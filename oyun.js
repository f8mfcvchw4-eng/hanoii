const $=id=>document.getElementById(id),MAX=AYARLAR.enBuyukDisk;
let n=3,pegs,sel=null,hist=[],timer=null,helped=false,hintPeg=[],best={};
try{best=JSON.parse(localStorage.getItem('hanoi-best'))||{}}catch(e){}
function positions(){const p=[];pegs.forEach((s,i)=>s.forEach(d=>p[d]=i));return p}
// Herhangi bir durumdan hedefe (C) en kısa yol: kalan hamle sayısı ve sıradaki hamle
function solve(){const p=positions();let t=2,left=0,next=null;for(let k=n;k>=1;k--){if(p[k]!==t){left+=2**(k-1);next=[p[k],t];t=3-p[k]-t}}return{left,next}}
function stop(){clearInterval(timer);timer=null;$('auto').textContent='Çözümü izle'}
function start(size){stop();n=size;pegs=[[],[],[]];for(let d=n;d;d--)pegs[0].push(d);sel=null;hist=[];helped=false;hintPeg=[];$('msg').textContent='';draw()}
function move(a,b){const d=pegs[a].at(-1),top=pegs[b].at(-1);if(!d||(top&&top<d))return false;pegs[b].push(pegs[a].pop());hist.push([a,b]);return true}
function finish(){if(pegs[2].length!==n)return;stop();const m=hist.length,min=2**n-1;
 if(helped){$('msg').textContent='Tamamlandı. Tabloya yazılması için yardımsız çözmeyi dene.';return}
 if(!best[n]||m<best[n]){best[n]=m;try{localStorage.setItem('hanoi-best',JSON.stringify(best))}catch(e){}}
 $('msg').textContent=m===min?(n<MAX?`Kusursuz: ${m} hamle. Şimdi ${n+1} diski dene.`:`Kusursuz: ${m} hamle. En üst seviyeyi bitirdin.`):`Çözdün: ${m} hamle. En az ${min} hamleyle de olur.`}
function tap(i){if(timer||pegs[2].length===n)return;hintPeg=[];$('msg').textContent='';
 if(sel===null){if(pegs[i].length)sel=i}else if(sel===i)sel=null;else{if(!move(sel,i))$('msg').textContent='Büyük disk küçüğün üstüne konamaz.';sel=null}
 finish();draw()}
function draw(){
 [...$('board').children].forEach((el,i)=>{el.classList.toggle('hint',hintPeg.includes(i));
  el.innerHTML=[...pegs[i]].reverse().map((d,j)=>`<span class="disk${sel===i&&!j?' up':''}" style="width:${28+d/Math.max(n,5)*70}%;background:hsl(${(d*AYARLAR.renkAdimi+AYARLAR.renkBaslangici)%360} 55% 38%)">${d}</span>`).join('')+`<span class="name">${'ABC'[i]}</span>`;
  el.setAttribute('aria-label',`${'ABC'[i]} çubuğu, diskler üstten: ${[...pegs[i]].reverse().join(', ')||'boş'}`)});
 $('moves').textContent=`Hamle: ${hist.length}`;
 [...$('levels').children].forEach((b,i)=>b.setAttribute('aria-pressed',i+1===n));
 $('table').innerHTML=Array.from({length:MAX},(_,i)=>i+1).map(k=>`<tr><td>${k}</td><td>${best[k]??'–'}</td><td>${best[k]?2**k-1:'?'}</td></tr>`).join('')}
for(let k=1;k<=MAX;k++){const b=document.createElement('button');b.textContent=k;b.setAttribute('aria-label',k+' disk');b.onclick=()=>start(k);$('levels').append(b)}
for(let i=0;i<3;i++){const b=document.createElement('button');b.className='peg';b.onclick=()=>tap(i);$('board').append(b)}
$('reset').onclick=()=>start(n);
$('undo').onclick=()=>{if(timer||!hist.length||pegs[2].length===n)return;const[a,b]=hist.pop();pegs[a].push(pegs[b].pop());sel=null;hintPeg=[];$('msg').textContent='';draw()};
$('hint').onclick=()=>{const{next}=solve();if(!next||timer)return;helped=true;sel=null;hintPeg=next;$('msg').textContent=`${'ABC'[next[0]]} çubuğundaki üst diski ${'ABC'[next[1]]} çubuğuna taşı.`;draw()};
$('auto').onclick=()=>{if(timer){stop();return}if(!solve().next)return;helped=true;sel=null;hintPeg=[];$('msg').textContent='';$('auto').textContent='Durdur';
 timer=setInterval(()=>{const{next}=solve();move(...next);finish();draw()},n>6?AYARLAR.hizliIzlemeHizi:AYARLAR.izlemeHizi)};
// Klavye: önce disk numarası (0 = 10. disk), sonra hedef çubuk (A, B, C)
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||timer||pegs[2].length===n)return;
 const k=e.key.toLowerCase(),c=['a','b','c'].indexOf(k);
 if(/^[0-9]$/.test(k)){const d=+k||10;if(d>n)return;const i=pegs.findIndex(s=>s.at(-1)===d);
  sel=i<0?null:i;hintPeg=[];$('msg').textContent=i<0?`${d} numaralı diskin üstünde başka disk var.`:'';draw()}
 else if(c>=0){if(sel===null){$('msg').textContent='Önce almak istediğin diskin numarasına bas.';return}tap(c)}});
start(Math.min(AYARLAR.baslangicDisk,MAX));
