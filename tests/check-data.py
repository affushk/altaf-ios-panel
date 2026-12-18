import re,json
from pathlib import Path
from urllib.parse import urlsplit
root=Path(__file__).resolve().parents[1]
def rd(name):return json.loads((root/'data'/f'{name}.json').read_text())
p=rd('chapters')
assert sorted(c['id'] for c in p)==list(range(1,115))
for lang in ('en','hi','hinglish'):
 assert sum(len(' '.join(c[lang]).split()) for c in p)>7000,lang
 assert all(all(isinstance(s,str) and s.strip() for s in c[lang]) for c in p),lang
assert all(re.search(r'[\u0900-\u097f]', ' '.join(c['hi'])) for c in p)
assert len(rd('characters'))==35 and len(rd('stories'))==33 and len(rd('mcu'))==11
assert len(rd('timeline'))>=88 and rd('timeline')[0]['year']==1939
for q in rd('quiz'):
 assert q['answer'] in q['answers'] and q['chapter'] in range(1,115)
for item in rd('sources'):
 assert urlsplit(item['url']).scheme=='https'
 assert item['chapters'] and set(item['chapters'])<=set(range(1,115))
for c in p:
 assert set(c.get('related',[]))<=set(range(1,115))
for icon in json.loads((root/'manifest.json').read_text())['icons']:
 assert (root/icon['src']).is_file()
for asset in (root/'assets/images').glob('*.svg'):
 assert '<svg' in asset.read_text()
assert (root/'.nojekyll').is_file()
print('PASS: 114 sequential chapters, three substantive languages, all datasets, quiz/related integrity, native assets and manifest')
