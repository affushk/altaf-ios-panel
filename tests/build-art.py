from pathlib import Path
import math,random
from PIL import Image, ImageDraw
base=Path(__file__).resolve().parents[1]
colors={'cover':('#fc405c','#f1be65'),'neutral':('#c53252','#ffd088'),'spider':('#ff3e52','#549dff'),'iron':('#f04b43','#eac06b'),'hulk':('#8fde59','#6da64b'),'thor':('#edbc63','#5c9eff'),'strange':('#ff984e','#ae88ff'),'panther':('#ba86ff','#6a3dba'),'cap':('#ff4b63','#6b94ed'),'thanos':('#b67ce8','#ecc578'),'doom':('#8dcba0','#d5cd82')}
def path(d,attrs=''):return f'<path d="{d}" {attrs}/>'
def circles(xs):return ''.join(f'<circle cx="{x}" cy="{y}" r="{r}"/>' for x,y,r in xs)
def symbol(t,x,y,s,a,b):
 geoms={
 'spider':path('M0 -101v202m-101 -101h202m-72 -72 144 144m0 -144 -144 144M0 -75Q31 -55 53 -53Q55 -26 75 0Q54 24 53 53Q26 55 0 75Q-28 55 -53 53Q-55 24 -75 0Q-55 -25 -53 -53Q-27 -53 0 -75ZM0 -40Q13 -29 29 -29Q31 -12 40 0Q30 12 29 29Q11 31 0 40Q-15 29 -29 29Q-29 14 -40 0Q-29 -13 -29 -29Q-14 -29 0 -40Z'),
 'iron':path('M0 -91 80 -45V45L0 91 -80 45V-45ZM0 -60 52 -30V30L0 60 -52 30V-30ZM0 -35 31 18H-31Z'),
 'hulk':path('M-65 50-79-10-68-43-49-39-39-67-16-64-6-77 17-69 29-62 49-59 59-39 77-27 70 30 54 58 24 77-24 77ZM-68-40-42-20-31 14M-38-65-14-39-7 1M-6-71 18-48 27-3M29-62 49-43 54-14M70-27 44 10 9 20-25 6-42 22'),
 'thor':path('M26-104-70 14H-11L-30 106 74-26H16Z'),
 'strange':path('M-86 0Q0-101 86 0Q0 101-86 0ZM0-92 79-46 79 46 0 92-79 46-79-46ZM-52 0 0-52 52 0 0 52Z')+circles([(0,0,20),(0,0,103)]),
 'panther':path('M-70-83-43-61 0-72 43-61 70-83 75-28 50 39 0 84-50 39-75-28ZM-50-27-18-18-30-1ZM50-27 18-18 30-1ZM0-6-10 18 0 24 10 18ZM-25 48 0 58 25 48'),
 'cap':circles([(0,0,96),(0,0,74),(0,0,51)])+path('M0-46 11-14 46-14 18 7 29 41 0 21-29 41-18 7-46-14-11-14Z'),
 'thanos':path('M0-98 85-48 85 48 0 98-85 48-85-48ZM0-69 52-15 31 54H-31L-52-15ZM-52-15H52M0-69-16-15 0 54 16-15Z')+circles([(0,0,112)]),
 'doom':path('M-80 65-71-38 0-93 71-38 80 65 45 39 27 73H-27L-45 39ZM-56-21 0-53 56-21 41 34 21 56H-21L-41 34ZM-42-12-16-9-19 5-37 3ZM42-12 16-9 19 5 37 3ZM-22 23H22M-20 32H20M-14 41H14'),
 'neutral':circles([(0,0,97),(0,0,79),(0,0,18)])+path('M0-101 25-28 101 0 25 28 0 101-25 28-101 0-25-28ZM-65-65 0-29 65-65 29 0 65 65 0 29-65 65-29 0Z')}
 return f'<g transform="translate({x} {y}) scale({s})" fill="none" stroke-linejoin="round" stroke-linecap="round"><g stroke="{a}" stroke-width="15" opacity=".2" filter="url(#glow)">{geoms[t]}</g><g stroke="{b}" stroke-width="5">{geoms[t]}</g><g stroke="white" stroke-width="1.2" opacity=".7">{geoms[t]}</g></g>'
for j,(t,(a,b)) in enumerate(colors.items()):
 rng=random.Random(1940+j)
 defs=f'''<defs><radialGradient id="bg"><stop stop-color="{a}" stop-opacity=".5"/><stop offset=".7" stop-color="#21162c"/><stop offset="1" stop-color="#090811"/></radialGradient><linearGradient id="rim"><stop stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient><pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.5" fill="#080710"/></pattern><filter id="glow"><feGaussianBlur stdDeviation="9"/></filter></defs>'''
 s=f'<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">{defs}<rect width="960" height="640" fill="url(#bg)"/>'
 for i in range(22):
  ang=i*math.pi/11; origin=(520,302)
  p=[(origin[0]+r*math.cos(ang+d),origin[1]+r*math.sin(ang+d)) for r,d in [(0,0),(800,-.026),(800,.026)]]
  s+='<polygon points="'+' '.join(f'{x:.1f},{y:.1f}' for x,y in p)+f'" fill="{a}" opacity="{rng.uniform(.025,.11):.3f}"/>'
 s+='<rect width="960" height="640" fill="url(#dots)" opacity=".27"/>'
 for i in range(118):
  x=rng.randint(18,944);y=rng.randint(18,620);r=rng.uniform(.5,2.3)
  s+=f'<circle cx="{x}" cy="{y}" r="{r:.2f}" fill="{b}" opacity="{rng.uniform(.12,.67):.2f}"/>'
 for n in [118,140,175,212,252]:
  s+=f'<circle cx="520" cy="298" r="{n}" fill="none" stroke="{b}" stroke-opacity="{.42 if n==175 else .20}" stroke-dasharray="{n%23+12} {n%16+8}"/>'
 for horizon in [512,544,580,622]:
  s+=path(f'M0 {horizon}H960',f'stroke="{a}" stroke-opacity=".39"')
 for x in range(-500,1501,90):s+=path(f'M520 360 {x} 640',f'stroke="{a}" stroke-opacity=".25"')
 if t=='cover':
  s+=f'<path d="M287 415 288 143 519 25 751 144 751 418 519 538Z" fill="#241121" fill-opacity=".80" stroke="url(#rim)" stroke-width="4"/>'
  s+=symbol('neutral',520,291,1.36,a,b)+symbol('spider',243,202,.54,a,'#ff7f8c')+symbol('thor',770,185,.56,a,'#ffd776')+symbol('strange',761,432,.45,a,'#ef9dff')+symbol('cap',258,430,.49,a,'#91b9ff')
 else:
  s+=f'<path d="M329 421 329 181 520 80 711 181 711 421 520 523Z" fill="#15101e" fill-opacity=".75" stroke="url(#rim)" stroke-width="3"/>'
  s+=symbol(t,520,298,1.50,a,b)
 s+=f'<path d="M39 92V35H123M837 35H921V92M39 545V602H123M837 602H921V545" fill="none" stroke="url(#rim)" stroke-width="3"/><text x="55" y="578" fill="{b}" font-family="monospace" font-size="12" letter-spacing="4">ZEN / EDITORIAL ART</text><text x="903" y="578" text-anchor="end" fill="{b}" font-family="monospace" font-size="12" letter-spacing="3">ARCHIVE VOL. 01</text></svg>'
 (base/'assets/images'/f'{t}.svg').write_text(s)
icon='''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="76" fill="#100c14"/><circle cx="256" cy="256" r="172" fill="#db2948"/><circle cx="256" cy="256" r="152" fill="none" stroke="#ffcf77" stroke-width="4"/><path d="M191 187H329L237 304H325V330H181L272 213H191Z" fill="#fff5ef"/></svg>'''
(base/'assets/icons/zen.svg').write_text(icon)
for n in [192,512]:
 factor=3
 im=Image.new('RGB',(n*factor,n*factor),'#100c14')
 d=ImageDraw.Draw(im)
 m=n*factor/512
 def pt(vals):return tuple(round(v*m) for v in vals)
 d.ellipse(pt((84,84,428,428)),fill='#db2948')
 d.ellipse(pt((104,104,408,408)),outline='#ffcf77',width=max(2,round(4*m)))
 d.polygon([pt(p) for p in [(191,187),(329,187),(237,304),(325,304),(325,330),(181,330),(272,213),(191,213)]],fill='#fff5ef')
 im.resize((n,n),Image.Resampling.LANCZOS).save(base/'assets/icons'/f'zen-{n}.png')
