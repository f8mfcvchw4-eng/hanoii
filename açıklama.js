// Oyun sonu: "En az kaç hamleyle olur?" düğmesi ve teoremdeki örnek hesap
const ornek=document.createElement('p');
ornek.hidden=true;
ornek.style.cssText='border:2px solid var(--accent);border-radius:8px;padding:12px;background:var(--panel)';
document.querySelector('.theorem').after(ornek);

const eskiBitir=finish;
finish=function(){
  eskiBitir();
  if(pegs[2].length!==n)return;           // oyun henüz bitmedi

  const disk=n, hamle=hist.length, enAz=2**disk-1, yardimli=helped;
  if(hamle===enAz)return;                 // en kısa çözümde düğme yok
  const mesaj=$('msg');
  mesaj.textContent=mesaj.textContent.replace(/ En az .*$/,'')+' '; // cevabı gizle

  const dugme=document.createElement('button');
  dugme.textContent='En az kaç hamleyle olur?';
  dugme.onclick=()=>{
    const sonuc=yardimli?'':`<br>Sen ${hamle} hamlede çözdün: ${hamle-enAz} hamle fazla.`;
    ornek.innerHTML=`<b>${disk} diskli senaryo:</b> 2<sup>${disk}</sup> − 1 = ${2**disk} − 1 = <b>${enAz} hamle</b>${sonuc}`;

    const tekrar=document.createElement('button');
    tekrar.textContent='Tekrar dene';
    tekrar.onclick=()=>{
      ornek.hidden=true;
      start(disk);
      $('board').scrollIntoView({behavior:'smooth',block:'center'});
    };
    ornek.append(document.createElement('br'),tekrar);

    ornek.hidden=false;
    document.querySelector('.theorem').scrollIntoView({behavior:'smooth',block:'start'});
  };
  mesaj.append(dugme);
};