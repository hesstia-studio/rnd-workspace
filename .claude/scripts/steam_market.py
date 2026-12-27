"""Collect Steam market data for /market-research. Sequential, resumable, polite.

  py -X utf8 .claude/scripts/steam_market.py census  --out <study>/corpus/data --tags "Card Battler,Deckbuilding"
  py -X utf8 .claude/scripts/steam_market.py summary --out <study>/corpus/data [--min-price 0.01] [--from 2022 --to 2025]
  py -X utf8 .claude/scripts/steam_market.py reviews --out <study>/corpus/data 1619520 804010

Always write into the gitignored corpus/ folder: review text is other people's writing.
Stores no reviewer IDs or names. Run ONE instance at a time: parallel runs hit HTTP 429.
"""
import argparse, datetime as dt, html, json, pathlib, re, statistics as st, time
import requests

S = requests.Session()
S.headers['User-Agent'] = 'Mozilla/5.0'
API = 'https://api.steampowered.com'
LANGS = ('english schinese tchinese japanese koreana german french brazilian russian spanish latam '
         'polish italian turkish indonesian thai vietnamese ukrainian').split()


def get(url, params=None, gap=1.6):
    for attempt in range(8):
        try:
            r = S.get(url, params=params, timeout=30)
            if r.status_code == 200:
                time.sleep(gap)
                return r.json()
            wait = int(r.headers.get('Retry-After') or 0) or 30 * (attempt + 1)
            print('http', r.status_code, 'waiting', wait, flush=True)
            time.sleep(wait)
        except (requests.RequestException, ValueError) as e:
            print(type(e).__name__, flush=True)
            time.sleep(10)
    raise SystemExit(f'Gave up on {url}. Run the same command again later to resume.')


def load(path, default):
    return json.loads(path.read_text(encoding='utf-8')) if path.exists() else default


def save(path, obj):
    tmp = path.with_suffix('.tmp')
    tmp.write_text(json.dumps(obj, ensure_ascii=False), encoding='utf-8')
    tmp.replace(path)


def census(out, names):
    tagfile = out / 'tags.json'
    tags = load(tagfile, None) or get('https://store.steampowered.com/tagdata/populartags/english')
    save(tagfile, tags)
    by_name = {html.unescape(t['name']).lower(): t['tagid'] for t in tags}
    missing = [n for n in names if n.lower() not in by_name]
    if missing:
        raise SystemExit(f'Unknown Steam tags: {missing}')
    pages = load(out / 'pages.json', {})
    ids = set()
    for n in names:
        tid, start, total = by_name[n.lower()], 0, 1
        while start < total:
            k = f'{tid}:{start}'
            if k not in pages:
                j = get('https://store.steampowered.com/search/results/', dict(
                    query='', start=start, count=100, tags=tid, category1=998, infinite=1,
                    cc='us', l='english', sort_by='Released_DESC', ndl=1))
                pages[k] = [j['total_count'], [int(x) for x in re.findall(r'data-ds-appid="(\d+)"', j['results_html'])]]
                save(out / 'pages.json', pages)
            total = pages[k][0]
            ids.update(pages[k][1])
            start += 100
        soon = get('https://store.steampowered.com/search/results/', dict(
            query='', start=0, count=1, tags=tid, category1=998, infinite=1, cc='us', l='english', filter='comingsoon'))
        print(n, 'released', total, '| coming soon', soon['total_count'], flush=True)
    items = load(out / 'items.json', [])
    todo = sorted(ids - {x.get('appid') for x in items})
    for i in range(0, len(todo), 50):
        q = dict(ids=[{'appid': x} for x in todo[i:i + 50]], context=dict(language='english', country_code='US'),
                 data_request=dict(include_reviews=True, include_tag_count=20, include_release=True,
                                   include_basic_info=True, include_all_purchase_options=True))
        items += get(API + '/IStoreBrowseService/GetItems/v1/', {'input_json': json.dumps(q)})['response'].get('store_items', [])
        save(out / 'items.json', items)
    print('DONE', len(items), 'items. Pages are cached: use a new --out folder for a fresh count.')


def list_price(x):
    """Price of the game alone. best_purchase_option can be a bundle, which overstates it."""
    cents = lambda o: int(o.get('original_price_in_cents') or o.get('final_price_in_cents') or 0) / 100
    own = [o for o in x.get('purchase_options', [])
           if o.get('packageid') and not o.get('bundleid') and o.get('included_game_count', 1) == 1]
    named = [o for o in own if o.get('purchase_option_name', '').strip().lower() == x['name'].strip().lower()]
    prices = [cents(o) for o in (named or own) if cents(o) > 0]
    best = x.get('best_purchase_option') or {}
    return min(prices) if prices else (0 if best.get('bundleid') else cents(best))


def games(out):
    names = {t['tagid']: html.unescape(t['name']) for t in load(out / 'tags.json', [])}
    seen = {}
    for x in load(out / 'items.json', []):
        if x.get('success') != 1 or x.get('type') != 0 or not x.get('appid'):
            continue
        r = x.get('release', {})
        soon = bool(x.get('is_coming_soon') or r.get('is_coming_soon'))
        d = r.get('steam_release_date')
        s = x.get('reviews', {}).get('summary_filtered', {})
        seen[x['appid']] = dict(
            id=x['appid'], name=x['name'], soon=soon, year=dt.date.fromtimestamp(d).year if d and not soon else None,
            price=list_price(x), reviews=s.get('review_count', 0), positive=s.get('percent_positive', 0),
            tags=[names.get(i, str(i)) for i in x.get('tagids', [])],
            desc=x.get('basic_info', {}).get('short_description', ''))
    return list(seen.values())


def line(label, rows):
    n = len(rows)
    if not n:
        return f'{label:26} n=0'
    k = sum(g['reviews'] >= 500 for g in rows)
    p, z = k / n, 1.96  # Wilson 95% interval
    mid, half = (p + z*z/(2*n)) / (1 + z*z/n), z * ((p*(1-p)/n + z*z/(4*n*n)) ** .5) / (1 + z*z/n)
    return (f'{label:26} n={n:5} median={st.median(g["reviews"] for g in rows):6.0f} '
            f'under10={100*sum(g["reviews"] < 10 for g in rows)/n:3.0f}% '
            f'50+={100*sum(g["reviews"] >= 50 for g in rows)/n:3.0f}% '
            f'500+={k:4} ({100*p:.1f}%, 95% {max(0, 100*(mid-half)):.0f}-{100*(mid+half):.0f}%)')


def summary(out, lo, hi, min_price):
    G = games(out)
    rel = [g for g in G if g['year']]
    print('released games', len(rel), '(the census prints coming-soon totals per tag)')
    for y in sorted({g['year'] for g in rel}):
        print(line(str(y), [g for g in rel if g['year'] == y]))
    W = [g for g in rel if lo <= g['year'] <= hi and g['price'] >= min_price]
    print(f'\nPaid, {lo}-{hi}\n' + line('all', W))
    for a, b in ((0, 5), (5, 10), (10, 15), (15, 20), (20, 30), (30, 999)):
        print(line(f'${a} to under ${b}', [g for g in W if a <= g['price'] < b]))
    counts = {}
    for g in W:
        for t in g['tags']:
            counts[t] = counts.get(t, 0) + 1
    for t in sorted((t for t, c in counts.items() if c >= 20), key=lambda t: -counts[t]):
        print(line(t, [g for g in W if t in g['tags']]))


def reviews(out, apps):
    def q(**k):
        return get(API + '/IUserReviewsService/GetAppReviews/v1/', {'input_json': json.dumps(k)}, gap=.5).get('response', {})
    for app in apps:
        f = out / f'rev_{app}.json'
        if f.exists():
            continue
        base = dict(appid=app, purchase_type=1, filter_offtopic_activity=False)
        o = dict(appid=app, lang={}, rows=[])
        o['all'] = q(**base, languages=['all'], num_per_page=1).get('query_summary', {})
        for l in LANGS:
            s = q(**base, languages=[l], num_per_page=1).get('query_summary', {})
            o['lang'][l] = [s.get('total_positive', 0), s.get('total_negative', 0)]
        # recent (filter 1) in all languages and English, then most helpful of all time (filter 0) in English
        for kind, langs, n, extra in (('all', ['all'], 100, dict(filter=1)), ('english', ['english'], 100, dict(filter=1)),
                                      ('helpful', ['english'], 40, dict(filter=0, day_range=0))):
            for vote in (1, 2):
                for x in q(**base, languages=langs, num_per_page=n, review_type=vote, **extra).get('reviews', []):
                    o['rows'].append(dict(
                        rid=x['recommendationid'], set=kind, up=x['voted_up'], lang=x['language'],
                        minutes=x['author'].get('playtime_at_review'), deck=x.get('primarily_steam_deck'),
                        refunded=x.get('refunded'), votes=x.get('votes_up'), created=x['timestamp_created'],
                        text=x['review'][:2500]))
        save(f, o)
        print(app, o['all'].get('total_reviews'), 'reviews;', len(o['rows']), 'sampled (sets overlap: dedupe on rid)', flush=True)


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('mode', choices=['census', 'summary', 'reviews'])
    p.add_argument('apps', nargs='*', type=int)
    p.add_argument('--out', required=True, type=pathlib.Path)
    p.add_argument('--tags', default='')
    p.add_argument('--min-price', type=float, default=.01)
    p.add_argument('--from', dest='lo', type=int, default=dt.date.today().year - 4)
    p.add_argument('--to', dest='hi', type=int, default=dt.date.today().year - 1)
    a = p.parse_args()
    if 'corpus' not in a.out.resolve().parts:
        p.error('--out must be inside a gitignored corpus/ folder')
    a.out.mkdir(parents=True, exist_ok=True)
    if a.mode == 'census':
        t = [x.strip() for x in a.tags.split(',') if x.strip()]
        census(a.out, t) if t else p.error('census needs --tags')
    elif a.mode == 'summary':
        summary(a.out, a.lo, a.hi, a.min_price)
    else:
        reviews(a.out, a.apps) if a.apps else p.error('reviews needs app IDs')
