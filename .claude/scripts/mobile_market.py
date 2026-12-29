"""Public App Store data for a mobile market study. Raw output goes to the gitignored corpus.

  py -X utf8 .claude/scripts/mobile_market.py charts  --out <study>/corpus/data
  py -X utf8 .claude/scripts/mobile_market.py census  --out <study>/corpus/data --terms <terms.json>
  py -X utf8 .claude/scripts/mobile_market.py artists --out <study>/corpus/data --ids <artist-ids.json>

Uses Apple's documented Search/Lookup API and the App Store chart feeds, one request every
3.2 seconds (Apple's stated limit is about 20 a minute). Finished requests are cached, so a stopped run resumes.
"""
import argparse, json, pathlib, time, urllib.parse, urllib.request

COUNTRIES = 'us gb ca au de fr jp kr br mx id ph th vn my in tr'.split()
KEEP = ('trackId trackName artistId artistName releaseDate currentVersionReleaseDate averageUserRating '
        'userRatingCount price genres description bundleId contentAdvisoryRating').split()


def get(url, tries=5):
    for n in range(tries):
        time.sleep(3.2)
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'market-study/1.0'})
            return json.loads(urllib.request.urlopen(req, timeout=60).read().decode('utf-8'))
        except Exception as e:
            print('retry', n, type(e).__name__, str(e)[:80], flush=True)
            time.sleep(20 * (n + 1))
    return None


def cached(path, url, shape):
    if path.exists():
        return json.loads(path.read_text(encoding='utf-8'))
    raw = get(url)
    if raw is None:
        print('FAILED', path.name, flush=True)
        return []
    data = shape(raw)
    path.write_text(json.dumps(data, ensure_ascii=False), encoding='utf-8')
    print(path.name, len(data), flush=True)
    return data


def apps(raw):
    return [{k: r.get(k) for k in KEEP} for r in raw.get('results', []) if r.get('trackId')]


def chart(raw):
    return [{'id': int(e['id']['attributes']['im:id']), 'name': e['im:name']['label'],
             'artist': e['im:artist']['label'], 'released': e['im:releaseDate']['label'][:10]}
            for e in raw['feed'].get('entry', [])]


def main():
    p = argparse.ArgumentParser()
    p.add_argument('mode', choices=['charts', 'census', 'artists'])
    p.add_argument('--out', required=True)
    p.add_argument('--terms')
    p.add_argument('--ids')
    p.add_argument('--genre', default='7012', help='App Store genre id, 7012 = Puzzle')
    a = p.parse_args()
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    if a.mode == 'charts':
        ids = set()
        for c in COUNTRIES:
            for kind in ('topfreeapplications', 'topgrossingapplications'):
                url = f'https://itunes.apple.com/{c}/rss/{kind}/limit=100/genre={a.genre}/json'
                ids |= {r['id'] for r in cached(out / f'chart_{c}_{kind[3:-12]}.json', url, chart)}
        ids = sorted(ids)
        for i in range(0, len(ids), 150):
            url = 'https://itunes.apple.com/lookup?country=us&id=' + ','.join(map(str, ids[i:i + 150]))
            cached(out / f'chartapps_{i:05d}.json', url, apps)
    elif a.mode == 'census':
        for genre, terms in json.loads(pathlib.Path(a.terms).read_text(encoding='utf-8')).items():
            for t in terms:
                q = urllib.parse.urlencode({'term': t, 'country': 'us', 'media': 'software',
                                            'entity': 'software', 'genreId': 6014, 'limit': 200})
                cached(out / f'search_{genre}_{t.replace(" ", "-")}.json', 'https://itunes.apple.com/search?' + q, apps)
    else:
        ids = json.loads(pathlib.Path(a.ids).read_text(encoding='utf-8'))
        for i in range(0, len(ids), 20):
            url = 'https://itunes.apple.com/lookup?country=us&entity=software&limit=200&id=' + ','.join(map(str, ids[i:i + 20]))
            cached(out / f'artists_{ids[i]}_{len(ids[i:i+20])}.json', url, apps)


if __name__ == '__main__':
    main()
