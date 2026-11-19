"""Read-only integrity check. Run from any directory with Python 3."""
from pathlib import Path
import hashlib
import json
import zipfile

root = Path(__file__).resolve().parents[1]
inventory = json.loads((root / 'docs/ASSET_INVENTORY.json').read_text())
manifest = json.loads((root / 'config/assets.json').read_text())
archive = root / 'assets/originals/2026-11-13' / inventory['archive']['name']
assert hashlib.sha256(archive.read_bytes()).hexdigest() == inventory['archive']['sha256']
with zipfile.ZipFile(archive) as source:
    assert source.testzip() is None
    entries = {Path(i.filename.encode('cp437').decode('gbk')).name: source.read(i) for i in source.infolist()}
archive_items = [item for item in inventory['files'] if item['source'].startswith('assets/originals/2026-11-13/')]
for item in archive_items:
    data = (root / item['source']).read_bytes()
    assert data == entries[item['name']], item['name']
    assert len(data) == item['bytes'], item['name']
    assert hashlib.sha256(data).hexdigest() == item['sha256'], item['name']
for item in inventory['files']:
    data = (root / item['source']).read_bytes()
    assert len(data) == item['bytes'], item['name']
    assert hashlib.sha256(data).hexdigest() == item['sha256'], item['name']
for key, asset in manifest.items():
    assert asset['src'].startswith('/assets/')
    candidate = (root / 'public' / asset['src'].lstrip('/')).resolve()
    assert candidate.is_relative_to(root / 'public/assets')
    assert candidate.read_bytes() == (root / asset['source']).read_bytes(), key
    assert asset['approval'] in {'approved-for-v0.2-preview', 'provided-for-v0.3-preview', 'created-for-v0.3-preview', 'provided-for-v0.4-preview'} and asset['publish'] is True
    assert asset['rightsStatus'] in {'pending-formal-confirmation', 'project-original-pending-internal-confirmation'}
    assert asset['width'] > 0 and asset['height'] > 0
assert len(archive_items) == 8
assert not list((root / 'public').rglob('*.psd'))
assert not list((root / 'public').rglob('*.zip'))
print(f"PASS: archive CRC/SHA-256, 8 archived source files, {len(inventory['files']) - 8} V0.3 records and {len(manifest)} preview mappings; no PSD/ZIP in public.")
print('NOTE: mapped assets are approved for preview use; formal rights confirmation remains pending.')
