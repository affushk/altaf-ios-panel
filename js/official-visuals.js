// Official YouTube oEmbed media and studio publicity explicitly shared for editorial use.
// Trailer thumbnails are supplied by YouTube's own oEmbed discovery, not video frames copied locally.
const video=(id,label)=>({video:id,thumb:'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg',videoLabel:label});
const image=(file,region,label,source)=>({image:'https://lumiere-a.akamaihd.net/v1/images/'+file+'?region='+region,label,source});
const still='523%2C0%2C3050%2C1716';
const dp='https://press.disney.co.uk/gallery/deadpool-and-wolverine-images';
const ff='https://press.disney.co.uk/gallery/the-fantastic-four-first-steps-logos-and-images';
const dpW=image('dvw1360_comp_ilm_v0011_463e2544.jpeg',still,'MCU · Deadpool & Wolverine (2024)',dp);
const wolverine=image('dvw1980_comp_lol_v0001_d9789a12.jpeg',still,'MCU · Wolverine in Deadpool & Wolverine (2024)',dp);
const deadpool=image('hod6480_comp_inh_v0003_fb8ebaa0.jpeg',still,'MCU · Deadpool in Deadpool & Wolverine (2024)',dp);
const fantastic=image('mfb1420_trl_comp_ddo_v0137_138cd848.jpeg',still,'MCU · The Fantastic Four: First Steps (2025)',ff);
const loki=image('lob_example_16-9_r_276ab6a3.jpeg','0,0,1665,937','MCU · Loki official series key art (2021)','https://press.disney.co.uk/news/marvel-studios-loki-key-art-now-available');
const ant=image('image002_c73ac2d3.png','0,0,508,751','MCU · Ant-Man and the Wasp: Quantumania (2023) official poster','https://press.disney.co.uk/news/new-action-packed-trailer-for-marvel-studios-ant-man-and-the-wasp-quantumania');
const guard=image('image002_3ec19c36.png','0,0,886,1312','MCU · Guardians of the Galaxy Vol. 3 (2023) official poster','https://press.disney.co.uk/news/marvel-studios-guardians-of-the-galaxy-vol-3-debuts-brandnew-trailer');
const spider=video('6URY_NBGmQA','Comics · The Amazing Spider-Man #1 (2022) trailer');
const ultSpider=video('jKuLR5KCiY0','Comics · Ultimate Spider-Man (2024) trailer');
const iron=video('ccBQ9WfR2kU','Comics · Iron Man #1 (2024) trailer');
const ww=video('MbRM8l4KYnw','Comics · Deadpool & Wolverine: WWIII #1 (2024) trailer');
const doom=video('5vgVtB_IMuI','Comics · One World Under Doom (2025) trailer');
const carnage=video('uee1ALnZcCc','Comics · Absolute Carnage (2019) trailer');
const black=video('TRTJfMvmN18','Comics · King in Black #1 (2020) trailer');
const blood=video('ijpy5ljnC_Q','Comics · Blood Hunt (2024) trailer');
const dd=video('Ozy1WksEhfk','MCU · Daredevil: Born Again Season 2 (2026) teaser');
const cap=video('gV4LG0BA_GM','Comics · Captain America: Sentinel of Liberty teaser');
const hulk=video('YRtxalQVJCU','Comics · The Immortal Hulk #1 behind the scenes');
const thor=video('ScdxKLFmbfA','Comics · Thor #1 trailer');
const strange=video('IRCM1lkx-TE','Comics · Doctor Strange #1 trailer');
const panther=video('xjDjIWPwcPU','MCU · Black Panther (2018) official trailer');
const four=video('B7mpN_cOAEs','Comics · Fantastic Four #1 teaser');
const xmen=video('Epec0RYI49k','Comics · X-Men: From the Ashes launch trailer');
const witch=video('A3F8tOMjNH4','Comics · Scarlet Witch #1 trailer');
const moon=video('x7Krla_UxRg','MCU · Moon Knight official trailer');
const ghost=video('IjwQU1NhGQE','Comics · Ghost Rider #1 trailer');
const marvel=video('Z1BCujX3pw8','MCU · Captain Marvel (2019) official trailer');
const vision=video('sXKnmgmbkoE','MCU · VisionQuest official trailer');
const thanos=video('OjTbZ6P70EI','Comics · Thanos #1 trailer');
const ultron=video('tmeOjFno6Do','MCU · Avengers: Age of Ultron (2015) teaser');
const mephisto=video('j3T3otFvnak','Comics · Mephisto | Marvel 101');
const magneto=video('fIYDM8YuEKQ','Marvel Recap · Professor X and Magneto');
const galactus=video('qFfTr75E0iU','Marvel Recap · Galactus and the Fantastic Four');
const venom=video('KutLv3F9WDA','Comics · Venom (Eddie Brock) | Marvel 101');
const dormammu=video('XPir5u1UQhI','Comics · Dormammu | Marvel 101');
const avengers=video('Hdss9QzeVDc','Comics · Avengers | Marvel 101');
const phase5=Object.assign({},dpW,video('6eK4WuY8Wvc','MCU · Deadpool & Wolverine (2024) trailer'));
const pressCap='https://press.disney.co.uk/gallery/captain-america-brave-new-world-logos-and-images';
const pressMarvel='https://press.disney.co.uk/gallery/the-marvels-logos-and-key-art';
const sourceOnly={
 23:{source:pressCap,sourceLabel:'MCU · Captain America: Brave New World press gallery (Sam Wilson)'},
 25:{source:pressCap,sourceLabel:'MCU · Red Hulk press gallery (not Bruce Banner)'},
 43:{source:'https://share.marvel.com/comics/discover/1989/kang-the-conqueror',sourceLabel:'Comics · Kang the Conqueror cover gallery'},
 46:{source:'https://share.marvel.com/comics/discover/984/green-goblin',sourceLabel:'Comics · Green Goblin cover gallery'},
 50:{source:'https://share.marvel.com/comics/discover/2517/bring-on-the-bad-guys',sourceLabel:'Comics · Red Skull and other villains'},
 51:{source:'https://share.marvel.com/comics/discover/2532/official-x-men-97-season-2-guide',sourceLabel:'Comics · Apocalypse references in the X-Men ’97 guide'},
 35:{source:pressMarvel,sourceLabel:'MCU · Captain Marvel in The Marvels press gallery'},
 32:{source:'https://press.disney.co.uk/gallery/daredevil.born.again.logo.and.images',sourceLabel:'MCU · Daredevil: Born Again stills'}
};
const pageVisuals={
 2:Object.assign({},fantastic,spider),11:Object.assign({},fantastic,four),19:dd,
 21:spider,22:iron,23:cap,24:thor,25:hulk,26:strange,27:panther,28:Object.assign({},wolverine,ww),29:Object.assign({},deadpool,ww),30:moon,31:ghost,32:dd,33:witch,34:vision,35:marvel,36:guard,37:ant,38:Object.assign({},fantastic,four),39:xmen,40:avengers,41:thanos,
 42:doom,44:galactus,45:magneto,47:venom,48:carnage,49:ultron,52:dormammu,53:mephisto,54:loki,55:black,
 82:carnage,83:black,86:blood,87:doom,91:ultSpider,103:ultron,105:loki,106:phase5,107:fantastic,110:dpW
};
export function visualFor(page){return {...(sourceOnly[page.id]??{}),...(pageVisuals[page.id]??{})}}
