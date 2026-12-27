"""Send a report PDF with a short summary to the user's Discord webhook.

  py -X utf8 .claude/scripts/send_report.py <file.pdf> --message <summary.txt> [--dry-run]

Reads the address from the DISCORD_WEBHOOK_URL user environment variable. It is a secret:
this script never prints it, and it must never be written into a file.
"""
import argparse, json, os, pathlib, sys
import requests


def webhook():
    url = os.environ.get('DISCORD_WEBHOOK_URL')
    if not url and sys.platform == 'win32':
        import winreg
        try:
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER, 'Environment') as k:
                url = winreg.QueryValueEx(k, 'DISCORD_WEBHOOK_URL')[0]
        except OSError:
            pass
    return url or sys.exit('DISCORD_WEBHOOK_URL is not set. Nothing was sent.')


p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
p.add_argument('pdf', type=pathlib.Path)
p.add_argument('--message', required=True, type=pathlib.Path, help='UTF-8 text file, under 2,000 characters')
p.add_argument('--dry-run', action='store_true')
a = p.parse_args()
text = a.message.read_text(encoding='utf-8').strip()
data = a.pdf.read_bytes()
if not data.startswith(b'%PDF'):
    sys.exit('That file is not a PDF. Nothing was sent.')
if not text or len(text) > 2000:
    sys.exit(f'The message has {len(text)} characters; Discord allows 1 to 2,000. Nothing was sent.')
url = webhook()
if a.dry_run:
    sys.exit(print(f'Dry run: would send {a.pdf.name} ({len(data):,} bytes) and {len(text)} characters.'))
try:
    r = requests.post(url, params={'wait': 'true'}, timeout=60,
                      data={'payload_json': json.dumps({'content': text, 'allowed_mentions': {'parse': []}})},
                      files={'files[0]': (a.pdf.name, data, 'application/pdf')})
except requests.RequestException as e:
    sys.exit(f'Not confirmed: {type(e).__name__}. Check Discord before sending again.')
if r.status_code != 200:
    sys.exit(f'Discord refused it: HTTP {r.status_code}.')
print('Sent:', ', '.join(f"{f['filename']} ({f['size']:,} bytes)" for f in r.json().get('attachments', [])))
