// Original stylised editorial character busts, not publisher images.
const palettes={
 21:['ee493e','16447a','e94b47','web'],22:['e64243','762435','f3c86e','armor'],23:['2875b7','234877','f0b38b','cap'],24:['de5159','335984','edba93','thunder'],25:['77ab46','493467','8ec45a','hulk'],26:['cb4c42','323e77','db986d','magic'],27:['32283f','201d38','6a4d82','cat'],28:['efbe40','25518a','e8ab77','logan'],29:['ce3e49','252539','df4651','dead'],30:['dfd9df','626483','c7c9df','moon'],31:['ef6846','242235','f4d9a8','flame'],32:['bc2b45','5b223e','eaa186','devil'],33:['e54c62','742040','d9a188','witch'],34:['79a15c','6b416b','bc4864','vision'],35:['d7454d','274a8e','edaa87','marvel'],36:['db7053','5b3555','ca936f','star'],37:['c34c54','39445f','d1d1d5','ant'],38:['4b9ee0','244e73','e4a783','four'],39:['edbd52','234784','d99979','cyclops'],40:['3f8ecb','233d78','f0aa80','cap'],41:['d3a84f','6a4e9e','ac81ca','thanos'],42:['589365','305945','adb8bf','doom'],43:['9364af','38817b','639ac2','kang'],44:['b0519a','503f89','d696be','galactus'],45:['db4e63','662d76','e9ae96','magnet'],46:['a36eca','568658','82c051','goblin'],47:['25263d','5f577e','313243','venom'],48:['d93b55','621a44','df3d54','carnage'],49:['8888a2','4e5476','c6bec4','ultron'],50:['48555b','282b39','c83a45','skull'],51:['5c71ab','3e405e','8ea7c7','apoc'],52:['ed6742','532a76','f1ad63','dormammu'],53:['c43a53','592440','e56463','meph'],54:['d4b75f','326959','dda37c','loki'],55:['393446','552439','ccb8c7','knull'],
 115:['e35d3f','743037','f1a55a','torch'],116:['47978a','24567f','d19373','namor'],117:['827ba9','573c78','ecc2a4','gwen'],118:['384774','27212e','a9515a','miles'],119:['ce9f39','724659','ddaa7b','wasp']
};
const specials={36:'Star-Lord',38:'Mister Fantastic',39:'Cyclops',40:'Captain America',115:'Original Human Torch',116:'Namor',117:'Spider-Gwen',118:'Miles Morales',119:'The Wasp'};
const path=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`;
const eye='M151 112Q171 99 190 122Q169 136 152 123Z M209 122Q230 99 249 112L248 123Q230 136 209 122Z';
const mask='M142 85Q159 68 200 66Q242 68 258 85L254 127 224 141 201 129 176 142 146 127Z';
const star='M200 148l6 15 16 1-12 11 4 16-14-8-14 8 4-16-12-11 16-1Z';
const common = {
 web:'M146 86L200 121L254 86 M142 129L200 121L257 129 M155 157L200 121L244 157 M185 66L200 121L215 66 M200 121V173',
 whisk:'M183 139L200 134L215 138 M189 151L201 154L213 149'
};
export function portrait(id){
 const p=palettes[id]; if(!p)return null;
 const [x,y,z,kind]=p,a='#'+x,b='#'+y,f='#'+z,k='#13111f',light='#fff2d9',s='stroke="#13111f" stroke-width="3.5" stroke-linejoin="round"';
 const flame=path('M128 165Q106 143 124 119Q105 100 137 66L135 95Q145 51 165 38L165 69Q188 53 193 23Q222 53 220 78Q238 66 240 45Q265 69 255 103L279 79Q297 120 270 170Z','#f26245',s)+path('M148 157L143 116 160 124 172 82 181 106 207 64 218 108 236 97 252 127 257 155Z','#ffca68',s);
 let back='',hair='',face='',chest='',eyes=path(eye,k), mouth=path(common.whisk,'none',s);
 const simpleHead='M150 66Q195 43 250 68L265 103 256 141 224 172 201 180 174 169 146 141 135 108Z';
 if(['web','miles','gwen','dead','cat','venom','carnage'].includes(kind)) {
  const wide=['venom','carnage'].includes(kind);
  face=path(kind==='gwen'?'M127 135L128 78 153 47 202 38 248 50 274 92 272 143 231 172 204 181 172 171Z':kind==='cat'?'M138 97L137 49 165 66 202 54 238 65 260 49 263 104 256 144 225 172 200 180 173 168 146 139Z':simpleHead,f,s);
  if(['web','miles'].includes(kind))face+=path(common.web,'none',`stroke="${kind==='web'?'#75262e':'#da354b'}" stroke-width="2.4"`)+path('M156 83Q200 57 244 83 M147 105Q200 84 254 105 M154 145Q200 163 246 145','none',`stroke="${kind==='web'?'#75262e':'#cb394e'}" stroke-width="2"`);
  if(kind==='dead')face+=path('M144 90Q169 75 191 113L180 146 148 134Z M209 113Q232 75 256 90L251 134 220 146Z',k);
  if(kind==='gwen')face+=path('M145 115L143 86 170 62 203 57 232 66 257 97 250 141 220 165 196 169 166 156Z','#faf3ed',s);
  if(wide){eyes=path('M140 89Q154 109 193 110L183 139Q150 134 140 89Z M260 89Q246 109 207 110L217 139Q250 134 260 89Z',light);mouth=path('M149 135Q201 156 253 135L238 160 215 174 188 175 163 163Z','#140f19',s)+path('M155 140L165 158 170 146 180 164 185 151 197 168 201 154 212 167 220 149 228 161 234 144 241 153 249 139Z',light)}
  else {eyes=path(eye,kind==='gwen'?'#423762':light,s);mouth=''}
  if(kind==='cat')chest=path('M131 173L157 180 144 195 178 188 172 207 199 197 227 207 221 188 254 195 242 180 272 173','#b8adc9',s);
 } else if(['armor','ultron','vision','ant','doom','apoc','kang'].includes(kind)){
  if(kind==='doom') back=path('M110 170L105 107 128 66 198 35 270 64 294 108 287 172 245 188 155 188Z',a,s);
  face=path(simpleHead,kind==='doom'?f:a,s)+path('M156 92L174 81 227 81 245 93 238 146 221 163 179 163 163 145Z',f,s);
  if(kind==='armor')face=path(simpleHead,a,s)+path('M152 88L166 81 176 89H224L233 81 247 88 244 144 222 165H179L158 145Z',f,s);
  if(kind==='ant')face+=path('M143 106L160 93 183 111 190 135 157 130Z M257 106L240 93 217 111 210 135 243 130Z','#be334f',s)+path('M143 114L130 72M259 114L269 72','none',s);
  if(kind==='kang')face+=path('M144 82L161 69 168 93 167 147 181 170 169 165 147 144 136 111Z M256 82L239 69 232 93 233 147 219 170 231 165 253 144 264 111Z',a,s);
  eyes=path('M158 110L191 115 188 126 160 122Z M209 115L242 110 240 122 211 126Z',kind==='ultron'?'#f24a60':light,s);
  mouth=path('M182 145H218L223 153H177Z',k);
  if(kind==='vision')face+=path('M200 78L208 91 200 101 192 91Z','#ffdb6a',s);
  if(kind==='apoc')mouth=path('M171 140Q199 123 229 140L226 153Q200 164 174 153Z',b,s)+path('M182 146Q202 150 217 145','none',s);
  if(kind==='armor')chest='<circle cx="200" cy="203" r="13" fill="#b5f9ff" stroke="#26385b" stroke-width="4"/>';
 } else if(['skull','flame','dormammu'].includes(kind)){
  if(kind!=='skull')back=flame;
  face=path('M142 97Q148 62 200 62Q255 62 259 99L253 128 235 139 232 158 216 172 185 172 168 156 163 138 147 127Z',f,s);
  eyes=path('M153 105L187 114 186 129 163 133 152 121Z M213 114L247 105 248 121 237 133 214 129Z M194 130L201 119 207 132 204 140 196 139Z',k);
  mouth=path('M172 148Q200 141 228 148L226 158H174Z',k)+path('M183 146V158 M194 145V158 M205 145V158 M217 146V158','none',`stroke="${f}" stroke-width="2"`);
  if(kind==='dormammu'){face=path('M146 108L161 90 185 95 201 84 221 96 240 90 254 108 245 146 215 163 187 162 157 147Z','#782942',s);eyes=path(eye,'#ffcf70'); mouth=path('M176 138L193 147 222 138 211 154 187 154Z','#ffbc6d',s)}
 } else {
  if(['witch','goblin','thunder','marvel','loki','knull','meph','star','namor','magic'].includes(kind)){
   hair=path('M131 109Q120 58 162 54Q200 25 244 52Q277 72 272 121L284 166 254 199 229 174 167 175 131 184 118 163Z',['thunder','marvel'].includes(kind)?'#e2bd69':kind==='knull'?'#d0cad5':['witch','meph','star'].includes(kind)?'#6a303d':'#282232',s)
  }
  face=path(simpleHead,f,s);
  if(['cap','logan','devil','witch','thanos','galactus','magnet','cyclops','loki','moon','star','wasp'].includes(kind)){
   const headpieces={
    cap:'M136 111L145 76 167 58 199 53 232 58 253 75 264 111 253 136 227 133 201 120 175 134 147 136Z',
    logan:'M138 111L120 52 168 77 199 62 232 76 280 52 262 111 249 145 229 133 200 114 171 135 151 145Z',
    devil:'M136 109L139 54 156 70 200 62 245 70 261 54 264 110 250 143 222 138 202 127 178 137 149 143Z',
    witch:'M134 119L133 48 165 72 199 82 234 73 264 47 267 120 241 147 239 105 201 95 158 105 157 147Z',
    thanos:'M133 104L138 76 167 57 233 57 263 76 269 104 256 139 240 138 239 91 201 81 161 91 160 138 145 139Z',
    galactus:'M136 145L127 91 108 102 114 43 153 68 172 52 200 43 225 52 247 68 287 43 293 103 274 92 263 143 243 154 239 99 200 83 161 99 156 153Z',
    magnet:'M128 124L132 85 159 60 200 51 238 61 267 83 274 124 256 154 236 162 239 110 224 93 202 114 178 93 159 110 163 159 144 153Z',
    cyclops:'M136 107L148 91 251 91 265 107 251 128 149 128Z',
    loki:'M132 112L133 78Q102 44 110 19Q137 50 171 65L202 61 231 65Q265 50 290 19Q296 45 269 78L269 112 249 138 241 96 202 85 159 96 151 138Z',
    moon:'M126 138L127 95 144 66 201 38 257 65 276 97 274 139 244 164 201 183 160 164Z',
    star:'M140 108L149 81 180 69 223 69 251 79 260 109 251 143 232 156 166 154 147 143Z',
    wasp:'M139 111L118 70 153 79 172 56 228 56 247 79 282 69 260 111 246 142 200 118 154 142Z'
   };
   face+=path(headpieces[kind],kind==='cap'||kind==='cyclops'?b:a,s);
   if(kind==='cap')face+='<text x="200" y="98" fill="#fff4e1" font-family="sans-serif" font-size="23" font-weight="900" text-anchor="middle">A</text>';
   if(kind==='moon'){face+=path('M157 111L171 89 200 78 229 90 244 111 232 146 200 169 167 145Z','#36364a',s)+path('M202 54Q185 61 199 74Q182 72 187 60Q193 52 202 54Z','#9a8ea8');eyes=path(eye,light,s);mouth=''}
   if(kind==='cyclops'){eyes=path('M150 107H250L246 116H154Z','#f04b56',s)}
   if(kind==='star'){eyes='<circle cx="172" cy="115" r="12" fill="#ef4c55" stroke="#2b1d28" stroke-width="4"/><circle cx="228" cy="115" r="12" fill="#ef4c55" stroke="#2b1d28" stroke-width="4"/>';mouth=path('M184 145H215L212 154H187Z',k)}
   if(kind==='thanos')mouth+=path('M190 158L191 171 M200 159V174 M210 158L209 171','none',s);
  }
  if(kind==='hulk')face+=path('M138 112L136 82 148 68 153 55 166 61 173 48 184 56 195 46 208 53 223 45 226 57 241 53 243 61 255 66 264 82 260 109 247 88 233 93 225 79 208 93 190 82 175 94 160 84 151 108Z','#282138',s);
  if(kind==='goblin')face+=path('M150 95L134 57 158 61 201 39 236 54 253 88 231 81 216 88 181 81Z',a,s)+path('M147 118L112 95 132 138 152 143Z M253 118L286 95 270 136 248 143Z',f,s);
  if(kind==='thunder')face+=path('M138 89L114 62 118 94 143 112 151 91 170 78 232 78 247 90 257 111 282 94 285 62 260 87 248 64 201 53 149 65Z','#c8cbd9',s);
  if(kind==='magic')face+=path('M143 101L138 73 162 58 193 54 215 59 237 52 256 72 262 86 253 103 239 81 219 83 194 75 168 80 156 95Z','#262233',s)+path('M176 139Q197 133 203 138Q214 135 225 142L213 157 219 166 202 173 187 165 193 157Z','#372434');
  if(kind==='marvel')face+=path(mask,'#b84845',s);
  if(kind==='meph')face+=path('M133 93L127 57 151 69 177 54 219 54 248 68 272 56 264 95 244 82 229 85 201 72 168 85 151 82Z','#4e2341',s);
  if(kind==='namor')face+=path('M129 93L113 79 124 117 145 131 145 97 164 83 184 83 198 70 220 82 238 80 256 98 252 131 275 117 287 79 268 94 257 65 201 50 155 61Z','#262434',s);
  if(kind==='knull')face+=path('M160 63L146 127 152 177 137 196 117 152 126 86 150 60Z M242 60L253 124 245 177 260 196 281 151 271 84 251 62Z','#e3d7d7',s);
  if(kind==='cap'||kind==='marvel')chest=path(star,light,s);
  if(kind==='four')chest='<circle cx="200" cy="199" r="17" fill="#e8f4ff" stroke="#183253" stroke-width="3"/><text x="200" y="207" font-size="23" font-family="sans-serif" font-weight="800" fill="#22537e" text-anchor="middle">4</text>';
  if(kind==='torch')back=flame;
 }
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240"><defs><radialGradient id="g"><stop stop-color="${b}"/><stop offset="1" stop-color="#100e1b"/></radialGradient><pattern id="p" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#fff" opacity=".18"/></pattern></defs><path fill="url(#g)" d="M0 0h400v240H0z"/><path fill="url(#p)" d="M0 0h400v240H0z"/><circle cx="201" cy="117" r="91" fill="none" opacity=".24" stroke="${a}" stroke-width="2"/><path d="M20 166L161 51 33 196z M345 36L254 113 385 51z M275 195L387 124 389 148z" fill="${a}" opacity=".2"/>${back}${path('M57 240L76 206 130 179 177 166 225 166 270 179 326 208 348 240Z',b,s)}${path('M75 221L120 184 164 175 155 195 200 217 244 195 235 175 278 185 324 222 277 213 253 240H149L122 213Z',a,s)}${hair}${face}${eyes}${mouth}${chest}<path d="M11 35V11H35 M365 11h24v24 M11 205v24h24 M365 229h24v-24" fill="none" stroke="${a}" stroke-width="1.5" opacity=".72"/></svg>`;
 return 'data:image/svg+xml,'+encodeURIComponent(svg);
}
const picks={2:[21,22,23],4:[115,116],5:[115,116],6:[115,116],7:[23,50],10:[38],11:[38,42],12:[25],13:[21],14:[24],15:[22],16:[26],17:[40,54],18:[39,45],19:[32],20:[27],23:[23],36:[36],37:[37,119],38:[38],39:[39],40:[23,22,24],56:[44,38],57:[21,46],58:[39,28],59:[39,28],60:[42,21],61:[41,26],62:[41,26],63:[41,26],64:[51,39],65:[33,40],66:[33,45],67:[23,22],68:[25],69:[25,22],70:[40,22],71:[46,40],72:[54,24],73:[24,23],74:[39,40],75:[49,40],76:[41,40],77:[21,117,118],78:[42,38],79:[35,22],80:[23,33],81:[24,54],82:[48,47],83:[55,47],84:[32],85:[39,40],86:[26,40],87:[42,38],90:[21],91:[118],92:[117],94:[40],95:[23],97:[41],102:[40],103:[49,40],104:[41],105:[33,54],106:[35,37]};
export function charactersOn(page,cast,lookup){
 const ids=picks[page.id]??(palettes[page.id]?[page.id]:[]);
 const out=[...new Set([...ids,...cast.map(c=>c.id)])].filter(id=>palettes[id]).slice(0,6);
 return out.map(id=>({id,name:specials[id]??lookup(id)?.character??lookup(id)?.title,src:portrait(id),source:lookup(id)?.sources?.[0]?.url}));
}
