"""Validate the shared photo catalog; report byte-identical files for curator review."""
from pathlib import Path
from collections import defaultdict
import hashlib
import json

root = Path(__file__).resolve().parents[1]


def unique_pairs(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f'Duplicate JSON key: {key}')
        result[key] = value
    return result


catalog = json.loads((root / 'media-library/catalog.json').read_text(), object_pairs_hook=unique_pairs)
assert catalog['schemaVersion'] == 1
paths = set()
hashes = defaultdict(list)
for key, record in catalog['photos'].items():
    path = record['path']
    asset = (root / path).resolve()
    assert record['id'] == key and path not in paths, key
    assert asset.is_relative_to(root) and asset.is_file() and str(asset.relative_to(root)) == path, path
    assert asset.suffix.lower() in {'.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif'}, path
    for name in ('course','species','bodySystem','organ','disease','diseaseProcess','morphologicDiagnosis','etiology','lecture','source','tags'):
        assert isinstance(record[name], list) and all(isinstance(x,str) for x in record[name]), (key,name)
    assert all(type(n) is int for n in record['exam']), key
    assert isinstance(record['usedIn'],list) and all(isinstance(a,dict) for a in record['usedIn']), key
    paths.add(path)
    hashes[hashlib.sha256(asset.read_bytes()).digest()].append(path)

duplicates = [group for group in hashes.values() if len(group)>1]
print(f'{len(paths)} valid paths, {len(duplicates)} groups of byte-identical files at different paths')
for group in duplicates:
    print(' = '.join(group))
