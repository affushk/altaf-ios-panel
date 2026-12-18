"""Run from the project root. Requires ReportLab, Pillow and the fonts below.
Optional media map: JSON mapping published press-gallery image URLs to authorized
local originals. No thumbnails are copied from YouTube. Builds a Hinglish PDF.
"""
import io,json,math,re,os
from pathlib import Path
from xml.sax.saxutils import escape,quoteattr
from PIL import Image,ImageOps
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab import rl_config
rl_config.useA85=0
from reportlab.platypus import Paragraph

W,H=360,787.5  # 1280 x 2800 aspect ratio (realme 15 5G, India)
M=26
D=W-M*2
P=Path('downloads/marvel-chronicles-phone-fit.pdf')
P.parent.mkdir(exist_ok=True)
fontroot=Path(os.getenv('ZEN_FONT_DIR','/usr/share/fonts/truetype/artifacts'))
for name,rel in [('Head','barlow-condensed/BarlowCondensed_700Bold.ttf'),('UI','manrope/Manrope_700Bold.ttf'),('Body','merriweather/Merriweather_400Regular.ttf')]:
 pdfmetrics.registerFont(TTFont(name,str(fontroot/rel)))
C=Canvas(str(P),pagesize=(W,H),pageCompression=1,invariant=1)
C.setTitle('Marvel Universe — The Ultimate Chronicles | Phone Fit')
C.setCreator('ZEN CREATIVITY · Phone Fit Edition')
C.setAuthor('ZEN CREATIVITY · @zencreativity27')
C.setSubject('Unofficial independent Marvel fan archive · Hinglish mobile edition')
C.setViewerPreference('FitWindow', 'true')
C.setViewerPreference('DisplayDocTitle', 'true')
PAGES=json.loads(Path('data/chapters.json').read_text())
media=json.loads(Path(os.environ['ZEN_MEDIA_JSON']).read_text()) if 'ZEN_MEDIA_JSON' in os.environ else {}
paths=json.loads(Path(os.environ['ZEN_PERMITTED_IMAGES_JSON']).read_text()) if 'ZEN_PERMITTED_IMAGES_JSON' in os.environ else {}
VOLS=[(4,20,'Marvel History'),(21,40,'The Heroes'),(41,55,'The Villains'),(56,88,'Legendary Comic Stories'),(89,100,'The Multiverse'),(101,114,'Marvel Cinematic Universe')]
PALETTE={'spider':'#ff717f','iron':'#ffb264','hulk':'#96deaa','thor':'#a6caff','strange':'#ffaa79','panther':'#caa8ff','cap':'#accdff','thanos':'#d0afff','doom':'#8ee0b3','cosmic':'#d0afff'}
GOLD='#fbc87e'; TEXT='#fcf2e6'; MUTED='#cbbfb7'; RED='#ff5869'
VOID='#100e17'; LINE='#4b343d'; BLK='#0b0a10'
Y=0;n=0;part=0;ACC=GOLD;p={}
def style(font,size,lead,color):
 return ParagraphStyle('_',fontName=font,fontSize=size,leading=lead,textColor=HexColor(color),splitLongWords=True)
def title(item): return item.get('titles',{}).get('hinglish',item['title'])
def body(s): return escape(str(s))
def line(x,y,s,font='UI',size=9,col=MUTED):
 C.setFont(font,size);C.setFillColor(HexColor(col));C.drawString(x,y,s)
def rule(y,col=LINE,x=M,width=D):
 C.setLineWidth(.6);C.setStrokeColor(HexColor(col));C.line(x,y,x+width,y)
def rect(x,y,w,h,col):
 C.setFillColor(HexColor(col));C.rect(x,y,w,h,fill=1,stroke=0)
def para(s,font='Body',size=15,lead=22,col=TEXT,space=9,width=D,x=M):
 global Y
 pp=Paragraph(s,style(font,size,lead,col))
 while pp:
  _,height=pp.wrap(width,H)
  if height<=Y-57: pp.drawOn(C,x,Y-height);Y-=height+space;return
  split=pp.split(width,Y-57)
  if split:
   _,h=split[0].wrap(width,H);split[0].drawOn(C,x,Y-h);pp=split[1] if len(split)>1 else None
  if pp: new_cont()
def symbol(x,y,r,color):
 C.setStrokeColor(HexColor(color)); C.setLineWidth(.65)
 for f in (1,.74,.31): C.circle(x,y,r*f,stroke=1,fill=0)
 for i in range(8):
  a=i*math.pi/4; s=math.sin(a);d=math.cos(a)
  C.line(x+s*r*.82,y+d*r*.82,x+s*r*1.09,y+d*r*1.09)
 q=C.beginPath()
 for i in range(8):
  a=i*math.pi/4;rr=r*(.72 if i%2==0 else .23)
  xy=(x+math.sin(a)*rr,y+math.cos(a)*rr); (q.moveTo if i==0 else q.lineTo)(*xy)
 q.close(); C.drawPath(q)
C.beginForm('halftone')
C.setFillColor(HexColor('#2c202c'))
for x in range(239,345,10):
 for y in range(652,757,10): C.circle(x,y,.85,fill=1,stroke=0)
C.endForm()
def end():
 rule(42)
 line(M,25,'ZEN CREATIVITY  /  @zencreativity27')
 C.setFont('UI',10);C.drawRightString(W-M,25,f'{n:03d}')
 C.showPage()
def start(continued=False):
 global Y,n
 n+=1
 rect(0,0,W,H,VOID)
 rect(0,H-6,W,6,ACC);rect(0,H-6,94,6,RED)
 C.doForm('halftone')
 line(M,H-29,'THE ULTIMATE CHRONICLES',col=GOLD)
 line(M,H-52,('CHAPTER '+f"{p['id']:02d}"+'   /   '+('CONTINUED' if continued else ((str(p['year'])+'  /  ') if p.get('year') else '')+p['type'].upper())),col=ACC)
 Y=H-67
 if continued: para(body(title(p)),'Head',30,32,TEXT,13)
def new_cont():
 global part
 end();part+=1;start(True)
def source(label,url):
 if not isinstance(url,str) or not url.startswith('https://'):return
 para('<link href='+quoteattr(url)+'>'+body(label)+'</link>','UI',12,16,ACC,5)
def dest(label,id):
 para(f'<link href="#ch{id}">{body(label)}</link>','UI',13,17,ACC,6)
def divider():
 global Y
 if Y<87: new_cont()
 rule(Y-4,LINE,width=57);symbol(M+66,Y-4,4,ACC);Y-=16
def vector_cover(back=False):
 global Y
 if back:
  para('THE ARCHIVE CONTINUES','Head',31,34,TEXT,14)
 else:
  para('MARVEL<br/>UNIVERSE','Head',66,61,TEXT,12)
  para('THE ULTIMATE CHRONICLES','Head',28,31,ACC,5)
  para('Hinglish · Phone Fit Edition','UI',13,19,MUTED,15)
 if Y<300: raise RuntimeError('cover layout')
 rect(M,Y-88,D,82,'#241625')
 symbol(W/2,Y-47,34,ACC)
 for s in (1,-1):
  symbol(W/2+s*89,Y-47,16,'#a95e78')
  rule(Y-47,LINE,x=W/2+s*112-15,width=30)
 Y-=101
def press(v):
 global Y
 local=paths.get(v.get('image'))
 if not local:return
 im=ImageOps.exif_transpose(Image.open(local)).convert('RGB')
 im.thumbnail((1120,820),Image.Resampling.LANCZOS)
 scale=min(D/im.width,148/im.height)
 w,h=im.width*scale,im.height*scale
 data=io.BytesIO();im.save(data,'JPEG',quality=86,optimize=True);data.seek(0)
 C.drawImage(ImageReader(data),M+(D-w)/2,Y-h,w,h)
 Y-=h+5
 para(body(v['label']+' · © Disney / Marvel'),'UI',9,13,MUTED,9)
for p in PAGES:
 i=p['id']; ACC=PALETTE.get(p['theme'],GOLD);part=0;start()
 C.bookmarkPage('ch'+str(i),fit='Fit')
 C.addOutlineEntry(f'{i:02d}  {title(p)}','ch'+str(i),0)
 if i in (1,114): vector_cover(i==114)
 else:
  para(body(title(p)),'Head',39,40,TEXT,10)
  if title(p)!=p['title']: para(body(p['title']),'UI',10,14,MUTED,7)
  rule(Y,ACC);Y-=12
  press(media.get(str(i),{}))
 for k,s in enumerate(p['hinglish']):
  if k==1:divider()
  para(body(s),size=14.7,lead=21.3)
 if i==3:
  para('CLICK TO OPEN A SECTION','UI',10,14,GOLD,9)
  for lo,hi,name in VOLS: dest(f'{lo:02d}–{hi:02d}  /  {name}',lo)
  dest('112  /  Reading guide',112)
  para('PDF reader ke bookmarks mein saare 114 chapter milenge.','UI',10,14,MUTED,8)
 if p.get('facts'):
  if Y<105:new_cont()
  para('QUICK REFERENCE','UI',10,14,ACC,7)
  for key,val in p['facts'].items():
   if val is None or val=='':continue
   if isinstance(val,list):val='; '.join(map(str,val))
   if isinstance(val,dict):val='; '.join(f'{k}: {x}' for k,x in val.items())
   para(body(key)+' · '+body(val),'UI',10.5,14,MUTED,3)
 v=media.get(str(i),{}); src=[]
 if p.get('cover',{}).get('url'):
  co=p['cover']; label='Original cover · '+co.get('caption',p['title'])
  if co.get('credits'):label+=' · '+co['credits']
  src.append((label,co['url']))
 if v.get('source'): src.append((v.get('sourceLabel','Official Marvel Studios press art · Source'),v['source']))
 if v.get('video'):src.append((v['videoLabel'],'https://www.youtube.com/watch?v='+v['video']))
 src.extend((s.get('label') or 'Official source',s.get('url')) for s in p.get('sources',[]))
 if src:
  if Y<96:new_cont()
  para('ARTWORK & SOURCES','UI',10,14,ACC,6)
  used=set()
  for label,url in src:
   if url and url not in used:source(label,url);used.add(url)
 if i not in (1,114) and p.get('related') and Y>138:
  para('READ NEXT','UI',10,14,GOLD,5)
  for j in p['related'][:2]:dest(f'{j:02d}  /  {title(PAGES[j-1])}',j)
 if i==114:
  if Y>129:divider()
  para('This is an unofficial, independent fan-made educational reference guide. Marvel characters, comic covers, trademarks and artwork belong to their respective rights holders. This website is not affiliated with or endorsed by Marvel or Disney.','UI',10,14,MUTED,8)
 end()
C.save()
print(f'{len(PAGES)} chapters; {n} pages; {P.stat().st_size:,} bytes')
