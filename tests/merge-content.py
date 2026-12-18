"""Editorial maintenance script. For a new edition supply researched chapter JSON arrays."""
from pathlib import Path
import sys, collections, json, re
base=Path(__file__).resolve().parents[1]
def dump(name,data): (base/'data'/f'{name}.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
data={}
for name in sys.argv[1:]:
 for row in json.loads(Path(name).read_text()):
  assert row['id'] not in data,row['id']
  data[row['id']]=row
assert len(data)==114 and sorted(data)==list(range(1,115)), sorted(set(range(1,115))-set(data))
names=['Spider-Man','Iron Man','Captain America','Thor','Hulk','Doctor Strange','Black Panther','Wolverine','Deadpool','Moon Knight','Ghost Rider','Daredevil','Scarlet Witch','Vision','Captain Marvel','Guardians of the Galaxy','Ant-Man','Fantastic Four','X-Men','Avengers','Thanos','Doctor Doom','Kang','Galactus','Magneto','Green Goblin','Venom','Carnage','Ultron','Red Skull','Apocalypse','Dormammu','Mephisto','Loki','Knull']
related={7:[23,50,102],11:[38,42,56],12:[25,68,69],13:[21,57,77],14:[24,54,81],15:[22,67,102],16:[26,52,94],17:[40,65,70],18:[39,58,59],20:[27,104,111],41:[61,62,63],42:[78,87,107],48:[82,83],55:[82,83],56:[11,44,98],57:[21,46,92],58:[39,45,59],59:[39,58,64],60:[61,78,107],61:[41,62,63,110],62:[61,63,110],63:[61,62],67:[65,70,79,110],68:[69,25,104],69:[68,25,87],70:[71,72,110],71:[70,72],72:[70,71,73],77:[21,91,92],78:[60,89,90,91],81:[14,24,54],82:[47,48,55,83],83:[82,55,87],84:[19,32,85],85:[18,39,86],86:[85,87,88],87:[42,78,88],88:[86,87,112],89:[90,91,92,93],90:[89,91,94],91:[78,90,92],94:[90,101,109],101:[102,108,110],107:[42,78,111],108:[102,106,109,111],109:[94,108,110],110:[61,67,70,101],111:[107,108],112:[21,61,70,113]}
hi={1:'मुखपृष्ठ',2:'Marvel Universe में आपका स्वागत है',3:'विषय-सूची',4:'Timely Comics की शुरुआत',6:'मूल Human Torch और Namor',8:'Atlas Comics का दौर',9:'Stan Lee, Jack Kirby और Steve Ditko',10:'आधुनिक Marvel का जन्म',21:'Spider-Man: पूरा परिचय',22:'Iron Man और उसके कवच',24:'Thor और Asgard',25:'Hulk के अलग-अलग रूप',26:'Doctor Strange और जादू',27:'Black Panther और Wakanda',37:'Ant-Man और The Wasp',57:'वह रात जब Gwen Stacy की मौत हुई',88:'नवीनतम सत्यापित Marvel कॉमिक इवेंट',89:'Marvel Multiverse क्या है?',91:'Earth-1610: Ultimate Universe',92:'Earth-65: Spider-Gwen',93:'Earth-2149: Marvel Zombies',94:'Earth-199999 और MCU का यूनिवर्स नंबर',96:'वैरिएंट और वैकल्पिक समयरेखाएँ',97:'Infinity Stones',98:'ब्रह्मांडीय शक्तियाँ',101:'MCU का परिचय',102:'MCU का पहला चरण',103:'MCU का दूसरा चरण',104:'MCU का तीसरा चरण',105:'MCU का चौथा चरण',106:'MCU का पाँचवाँ चरण',107:'MCU का छठा चरण',108:'MCU फ़िल्मों का रिलीज़ क्रम',109:'MCU की कहानियों का क्रम',110:'कॉमिक्स और फ़िल्मों में अंतर',111:'Marvel Studios की घोषित आगामी परियोजनाएँ',112:'Marvel की कॉमिक्स पढ़ने की मार्गदर्शिका',113:'स्रोत और श्रेय',114:'पिछला कवर'}
roman={1:'Front Cover',2:'Marvel Universe mein aapka swagat hai',3:'Chapters ki list',4:'Timely Comics ki shuruaat',6:'Pehla Human Torch aur Namor',8:'Atlas Comics ka daur',9:'Stan Lee, Jack Kirby aur Steve Ditko',10:'Modern Marvel ka janm',21:'Spider-Man: poora parichay',22:'Iron Man aur uske armors',24:'Thor aur Asgard',25:'Hulk ke alag-alag roop',26:'Doctor Strange aur jaadu',27:'Black Panther aur Wakanda',37:'Ant-Man aur The Wasp',88:'Naye verified Marvel comic events',89:'Marvel Multiverse kya hai?',94:'Earth-199999 aur MCU ka universe number',96:'Variants aur alternate timelines',98:'Cosmic Entities kaun hain?',101:'MCU ka parichay',102:'MCU ka pehla phase',103:'MCU ka doosra phase',104:'MCU ka teesra phase',105:'MCU ka chautha phase',106:'MCU ka paanchva phase',107:'MCU ka chhatha phase',108:'MCU films ka release order',109:'MCU kahaaniyon ka timeline',110:'Comics aur movies mein farq',111:'Marvel Studios ke announced projects',112:'Marvel reading guide',113:'Sources aur credits',114:'Back Cover'}
ranges={60:[1984,1985],67:[2006,2007],68:[2006,2007],71:[2008,2009,2010],77:[2014,2015],78:[2015,2016],83:[2020,2021],84:[2021,2022],88:[2026],102:[2008,2010,2011,2012],103:[2013,2014,2015],104:[2016,2017,2018,2019],105:[2021,2022],106:[2023,2024,2025],107:[2025,2026]}
tags={1:'guide',2:'guide',3:'guide',114:'guide'}
gcd={
73:(1033342,'Fear Itself #1 · 2011 Stuart Immonen variant','Stuart Immonen'),
74:(934752,'Avengers vs. X-Men #1 · 2012',None),
75:(1092288,'Age of Ultron #1 · 2013',None),
76:(1136812,'Infinity #1 · 2013','Adam Kubert'),
77:(1273155,'The Amazing Spider-Man #9 · Spider-Verse Part One (2014)',None),
78:(1352220,'Secret Wars #1 · 2015','Alex Ross'),
79:(1576787,'Civil War II #1 · 2016','Marko Djurdjević'),
80:(1696237,'Secret Empire #1 · 2017',None),
81:(1944270,'War of the Realms #1 · 2019','Art Adams'),
82:(1996830,'Absolute Carnage #1 · 2019','Ryan Stegman'),
83:(2171671,'King in Black #1 · on sale 2020, cover dated 2021',None),
84:(2285263,"Devil’s Reign #1 · on sale 2021, cover dated 2022",None),
85:(2419945,'A.X.E.: Judgment Day #1 · 2022',None),
86:(2627387,'Blood Hunt #1 · 2024',None),
87:(2710478,'One World Under Doom #1 · 2025',None),
}
sources=collections.defaultdict(lambda:{'labels':[],'chapters':[]})
timeline={i:[] for i in range(1939,2027)}
for i,p in sorted(data.items()):
 if i in tags:p['type']=tags[i]
 if i==61:p['facts']['Cover date range']='July–December 1991 (six issues)'
 if p.get('coverSource') and not p.get('cover'):
  p['cover']={'url':p['coverSource'],'caption':p.get('coverCaption',p['title']),'credits':p.get('coverCredit','Marvel Comics')}
 if i==61:
  p['cover']={'url':'https://www.comics.org/issue/49842/','caption':'The Infinity Gauntlet #1 · July 1991 cover date · direct edition','credits':'Cover: George Pérez (pencils and inks), John Stracuzzi (colors) · © Marvel'}
 if i==2:
  p['sources']=[x for x in p['sources'] if x['url']!='https://www.marvel.com/unlimited']
  p['sources'].append({'label':'Marvel Help Center · Marvel Comics powered by WEBTOON','url':'https://help.marvel.com/article/marvel-what-is-marvel-comics'})
 p['sources']=[x for x in p['sources'] if x['url'] not in {'https://prhcomics.com/book/?isbn=75960621563800111','https://prhcomics.com/book/?isbn=75960620860900971','https://share.marvel.com/comics/issue/21034/secret_invasion_2008_1','https://share.marvel.com/comics/issue/3530/hulk_1999_92'}]
 if i in gcd:
  issue,caption,artist=gcd[i]
  p['cover']={'url':f'https://www.comics.org/issue/{issue}/','caption':caption,'credits':('Cover: '+artist+' · © Marvel') if artist else 'Full cover credits on issue record · © Marvel'}
 if i==88:
  p['cover']={'url':p['sources'][0]['url'],'caption':'Avengers #2 · December 16, 2026 on-sale listing','credits':'Artwork credits at the authorized distributor · © Marvel'}
 if p.get('cover') and not any(x['url']==p['cover']['url'] for x in p['sources']):
  p['sources'].append({'label':'Original-cover reference · '+p['title'],'url':p['cover']['url']})
 if 21<=i<=55:p['character']=names[i-21]
 p['related']=related.get(i,[])
 if i in hi or i in roman:p['titles']={k:d[i] for k,d in [('hi',hi),('hinglish',roman)] if i in d}
 ys=ranges.get(i,([p['year']] if isinstance(p.get('year'),int) else []))
 if i in (1,2,3,101,108,109,110,111,112,113,114):ys=[]
 p['timelineYears']=ys
 for y in ys:timeline.setdefault(y,[]).append(i)
 for key in ['en','hi','hinglish']:
  assert isinstance(p[key],list) and len(p[key]) and all(isinstance(q,str) and len(q)>10 for q in p[key]),(i,key)
 for s in p['sources']:
  if not s.get('label'):s['label']=s.get('title','Publisher source')
  assert s['url'].startswith('https://'),(i,s)
  out=sources[s['url']]
  if s['label'] not in out['labels']:out['labels'].append(s['label'])
  if i not in out['chapters']:out['chapters'].append(i)
pages=[data[i] for i in sorted(data)]
dump('chapters',pages)
dump('characters',[p for p in pages if 21<=p['id']<=55])
dump('stories',[p for p in pages if 56<=p['id']<=88])
dump('mcu',[p for p in pages if 101<=p['id']<=111])
dump('timeline',[{'year':y,'chapterIds':ids} for y,ids in sorted(timeline.items())])
dump('sources',[{'url':u,**v} for u,v in sorted(sources.items())])
dump('translations',{'default':'hinglish','languages':['hinglish','en','hi'],'chapters':{p['id']:{k:p[k] for k in ['en','hi','hinglish']} for p in pages}})
print(len(pages),'chapters;',len(sources),'unique source URLs;',len(timeline),'timeline years')
