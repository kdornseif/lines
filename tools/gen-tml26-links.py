#!/usr/bin/env python3
"""Build festivals/tml26/links.json from tools/tml26_links_src.py and the bios in tools/tml26_artists.py.

Keys per artist: ig (Instagram handle), sp (Spotify artist id), sc (SoundCloud path),
bio (URL of a bio page), b (short bio text), unc (1 = best match, unconfirmed).
Entries already in links.json that came from the EDC research are kept as the base.
"""
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, here)
from tml26_artists import A
import tml26_links_src as S

out_path = os.path.join(here, '..', 'festivals', 'tml26', 'links.json')
old = json.load(open(out_path))
EDC_BASE = {'CamelPhat', 'Da Tweekaz', 'Funk Tribu', 'Hannah Laing', 'Martin Garrix',
            'Miss Monique', 'Nakadia', 'SABAI', 'Space 92'}
UNC = {'Mike Bond'}

L = {}
for name in A:
    e = dict(old[name]) if name in EDC_BASE and name in old else {}
    if name in S.W:
        ig, sp, sc, cc, wp = S.W[name]
        for k, v in (('ig', ig), ('sp', sp), ('sc', sc)):
            if v: e[k] = v
        if wp: e['bio'] = 'https://en.wikipedia.org/wiki/' + wp
    if name in S.I:
        ig, sp, sc, cc, bio, b = S.I[name]
        for k, v in (('ig', ig), ('sp', sp), ('sc', sc)):
            if v: e[k] = v
        if bio and 'bio' not in e: e['bio'] = bio
    if name in S.R:
        for k, v in S.R[name].items():
            if k in ('ig', 'sp', 'sc', 'bio', 'unc') and v: e[k] = v
    if name in UNC: e['unc'] = 1
    bio_text = A[name][3]
    if bio_text: e['b'] = bio_text
    L[name] = e

with open(out_path, 'w') as f:
    json.dump(L, f, ensure_ascii=False, indent=0, sort_keys=False)
    f.write('\n')
found = sum(1 for v in L.values() if v.get('ig') or v.get('sp') or v.get('sc'))
print(f'wrote links.json: {len(L)} artists, {found} with a profile link, '
      f'{sum(1 for v in L.values() if v.get("unc"))} unconfirmed')
print('no profile:', ', '.join(n for n, v in L.items() if not (v.get('ig') or v.get('sp') or v.get('sc'))))
