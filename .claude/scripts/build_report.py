"""Build <study>/REPORT.html and a PDF from <study>/REPORT.md.

  py -X utf8 .claude/scripts/build_report.py research/<study> --pdf Short-name-REPORT.pdf

REPORT.md may contain:
  [S1]              a citation; it must exist in sources.md (first two columns: ID, Source; third: URL)
  <!--SOURCES-->    replaced by the list of the sources the report cites
  ```chart {json}```  a chart block, one of:
     {"type":"stacked","title":"..","series":["A","B"],"rows":[["2025",1,2]],"note":".."}   up to 3 series
     {"type":"bars","title":"..","rows":[["Name",96]],"highlight":["Name"],"note":".."}
"""
import argparse, html, json, os, pathlib, re, shutil, subprocess, sys, tempfile
import markdown

COLORS = ['#257de0', '#f47230', '#00b894']  # fixed order, validated for colour blindness
INK, MUTED, GRID, QUIET = '#191919', '#666666', '#e4e4e4', '#b9bdc3'
CSS = '''@page{size:A4;margin:16mm 15mm 17mm}*{box-sizing:border-box}body{font:15px/1.5 "Segoe UI",Arial,sans-serif;color:#191919;max-width:820px;margin:0 auto;padding:28px 20px;background:#fff}
h1{font-size:28px;line-height:1.2;margin:0 0 4px}h2{font-size:20px;margin:30px 0 8px;border-top:2px solid #191919;padding-top:12px}h3{font-size:16px;margin:20px 0 6px}
table{border-collapse:collapse;width:100%;margin:10px 0 14px;font-size:13.5px}th,td{border-bottom:1px solid #dcdcdc;padding:6px 8px;text-align:left;vertical-align:top}th{background:#f4f5f7;font-weight:600}
figure{margin:14px 0}figcaption{margin-bottom:8px}svg{width:100%;height:auto;font:12px "Segoe UI",Arial,sans-serif}.note{font-size:12px;color:#666;margin:4px 0}
.persona{border:1px solid #cfd3d8;border-radius:8px;padding:12px 16px;margin:12px 0}.persona h3{margin:0}.persona table{margin:6px 0 0}.persona th{width:104px;background:none}.persona tr:last-child>*{border:0}.q{font-style:italic;margin:4px 0}
.tag{font-size:12px;font-weight:600;background:#e6f0fc;color:#0e3d7e;border-radius:10px;padding:2px 9px;margin-left:6px}.c{font-size:11px;color:#1b64be;text-decoration:none}a{color:#1b64be}.src{font-size:11.5px;list-style:none;padding:0}.src li{margin:3px 0;overflow-wrap:anywhere}
@media print{body{font-size:10.5pt;padding:0;max-width:none}table{font-size:9pt}h2,h3,figcaption{break-after:avoid}tr,figure,.persona{break-inside:avoid}.persona,th,.tag{print-color-adjust:exact;-webkit-print-color-adjust:exact}.src{font-size:8pt}}
@media(max-width:600px){table{display:block;overflow-x:auto}}'''


def nice_step(top):
    base = 10 ** (len(str(int(max(top, 1)))) - 1)
    return next(s for s in (base / 5, base / 2, base, base * 2) if top / s <= 5)


def stacked(c):
    series, rows = c['series'], c['rows']
    if len(series) > len(COLORS):
        sys.exit('A stacked chart takes at most 3 series. Fold the rest into "Other".')
    top = max(sum(r[1:]) for r in rows) * 1.07
    x0, y0, h, step = 48, 262, 205, nice_step(top)
    o = [f'<svg viewBox="0 0 680 300" role="img" aria-label="{html.escape(c["title"])}">']
    x = x0
    for n, col in zip(series, COLORS):
        o.append(f'<rect x="{x}" y="6" width="11" height="11" rx="2" fill="{col}"/><text x="{x+16}" y="16" fill="{INK}">{html.escape(n)}</text>')
        x += len(n) * 6.6 + 40
    t = 0
    while t <= top:
        y = y0 - h * t / top
        o.append(f'<line x1="{x0}" x2="672" y1="{y:.1f}" y2="{y:.1f}" stroke="{GRID}"/><text x="{x0-6}" y="{y+4:.1f}" text-anchor="end" fill="{MUTED}">{t:,.0f}</text>')
        t += step
    slot = 624 / len(rows)
    w = min(24, slot * .6)
    for i, (label, *vals) in enumerate(rows):
        cx, y = x0 + slot * (i + .5), y0
        for j, (v, col) in enumerate(zip(vals, COLORS)):
            hh = h * v / top
            gap = 2 if j < len(vals) - 1 and hh > 4 else 0
            o.append(f'<rect x="{cx-w/2:.1f}" y="{y-hh+gap:.1f}" width="{w:.1f}" height="{max(hh-gap, 1):.1f}" fill="{col}"/>')
            y -= hh
        o.append(f'<text x="{cx:.1f}" y="{y-6:.1f}" text-anchor="middle" fill="{INK}" font-weight="600">{sum(vals):,}</text>'
                 f'<text x="{cx:.1f}" y="{y0+17}" text-anchor="middle" fill="{MUTED}">{html.escape(str(label))}</text>')
    return ''.join(o) + '</svg>'


def bars(c):
    rows, hi = c['rows'], c.get('highlight')
    top = max(v for _, v in rows)
    o = [f'<svg viewBox="0 0 680 {len(rows)*24+4}" role="img" aria-label="{html.escape(c["title"])}">']
    for i, (n, v) in enumerate(rows):
        y, w = 6 + i * 24, max(470 * v / top, 5)
        col = COLORS[0] if hi is None or n in hi else QUIET
        o.append(f'<text x="152" y="{y+13}" text-anchor="end" fill="{INK}">{html.escape(n)}</text>'
                 f'<path d="M160 {y}h{w-4:.1f}a4 4 0 0 1 4 4v9a4 4 0 0 1 -4 4h-{w-4:.1f}z" fill="{col}"/>'
                 f'<text x="{167+w:.1f}" y="{y+13}" fill="{INK}" font-weight="600">{v:,}</text>')
    return ''.join(o) + '</svg>'


def chart(m):
    c = json.loads(m.group(1))
    svg = {'stacked': stacked, 'bars': bars}[c['type']](c)
    return (f'<figure><figcaption><b>{html.escape(c["title"])}</b></figcaption>{svg}'
            f'<p class="note">{html.escape(c.get("note", ""), quote=False)}</p></figure>')


def find_chrome():
    known = [r'C:\Program Files\Google\Chrome\Application\chrome.exe',
             r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe', '/usr/bin/google-chrome']
    return next((p for p in known if os.path.exists(p)), None) or shutil.which('chrome') or shutil.which('google-chrome')


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('study', type=pathlib.Path)
    p.add_argument('--pdf', help='PDF file name; leave out to build HTML only')
    a = p.parse_args()
    study = a.study.resolve()
    text = (study / 'REPORT.md').read_text(encoding='utf-8')
    src = {}
    for l in (study / 'sources.md').read_text(encoding='utf-8').splitlines():
        c = [x.strip() for x in l.strip().strip('|').split('|')]
        if len(c) > 2 and re.fullmatch(r'S\d+', c[0]):
            src[c[0]] = (c[1], re.findall(r'https?://\S+', c[2]))
    used = sorted(set(re.findall(r'\[(S\d+)\]', text)), key=lambda s: int(s[1:]))
    missing = [s for s in used if s not in src]
    if missing:
        sys.exit(f'Cited but not in sources.md: {missing}')
    title = re.search(r'^# (.+)$', text, re.M).group(1)
    text = re.sub(r'^```chart\s*\n(.*?)\n```$', chart, text, flags=re.M | re.S)
    link = lambda u: f'<a href="{html.escape(u)}">{html.escape(u if len(u) < 95 else u[:92] + "...")}</a>'
    text = text.replace('<!--SOURCES-->', '<ul class="src">' + ''.join(
        f'<li id="{s}"><b>{s}</b> {src[s][0]}. ' + ' '.join(map(link, src[s][1])) + '</li>' for s in used) + '</ul>')
    body = markdown.markdown(text, extensions=['tables', 'md_in_html'])
    body = re.sub(r'\[(S\d+)\]', r'<a class="c" href="#\1">[\1]</a>', body)
    out = study / 'REPORT.html'
    out.write_text('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" '
                   f'content="width=device-width,initial-scale=1"><title>{html.escape(title)}</title>'
                   f'<style>{CSS}</style></head><body>{body}</body></html>', encoding='utf-8')
    print('html', out, '| sources cited:', len(used))
    if a.pdf:
        exe = find_chrome() or sys.exit('Chrome not found, so no PDF was made.')
        pdf = study / a.pdf
        pdf.unlink(missing_ok=True)  # a stale PDF must not pass for a new one
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as prof:
            subprocess.run([exe, '--headless', '--disable-gpu', '--no-pdf-header-footer', f'--user-data-dir={prof}',
                            f'--print-to-pdf={pdf}', out.as_uri()], capture_output=True, timeout=120)
        if not pdf.exists():
            sys.exit('Chrome did not write the PDF.')
        print('pdf', pdf, pdf.stat().st_size, 'bytes')


if __name__ == '__main__':
    main()
