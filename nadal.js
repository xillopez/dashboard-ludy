/* Colexio Ludy — Nadal 2026. Especial do luns 21 de decembro.
   Substitúe só nadal.js. Mantén nadal.css e o resto do taboleiro.
   Vista de proba: ?nadal21=proba */
(() => {
  'use strict';
  const inicio = '2026-12-07', fin = '2026-12-21';
  const especial = '2026-12-21';
  const proba = new URLSearchParams(location.search).get('nadal21') === 'proba';
  const festivos = new Set(['2026-12-07', '2026-12-08']);
  const escenas = new Map([
    ['09:00', ['🌰', 'Bos días! Chegou o Apalpador']],
    ['09:50', ['❄️', 'Neva no Courel!']],
    ['10:40', ['🧤', 'As luvas van bailar']],
    ['11:30', ['⛄', 'Un boneco de neve no recreo!']],
    ['12:00', ['🔔', 'Soan as campás!']],
    ['12:20', ['🌰', 'Unha presa de castañas!']],
    ['13:10', ['⭐', 'Unha estrela sobre o Courel']],
    ['13:50', ['🎄', 'Acéndense as luces!']],
    ['14:00', ['🌙', 'Ata mañá! Bo Nadal!']]
  ]);
  const despedida = new Map([
    ['09:00', ['🎄', 'Benvidos ao último día do trimestre!', 'Hoxe celebramos o Nadal no Ludy', 'fanfarria']],
    ['09:50', ['🎵', 'Arrolos e soños', 'Festival de Nadal · Colexio Ludy', 'muineira']],
    ['10:40', ['⭐', 'Que brillen os vosos soños!', 'Un Nadal cheo de ilusión', 'estrelas']],
    ['11:30', ['⛄', 'Un recreo de festa!', 'Risas, xogos e moita alegría', 'cascabeis']],
    ['12:00', ['🌰', 'Unha aperta do Apalpador!', 'Que non falten as castañas nin os soños', 'palmas']],
    ['12:20', ['🎶', 'Viva a música e viva o Nadal!', 'Celebramos xuntos o fin do trimestre', 'muineira2']],
    ['13:10', ['🌈', 'Soñemos cun mundo mellor', 'Paz, amizade e alegría', 'arrolo']],
    ['13:50', ['🎁', 'Grazas por este trimestre!', 'Unha aperta de todo o Colexio Ludy', 'campas']],
    ['14:00', ['🎉', 'Bo Nadal e feliz 2027!', 'Felices vacacións! · Notas por Abalar ás 14:00', 'final']]
  ]);
  const reloxo = new Intl.DateTimeFormat('en-GB', {
    timeZone:'Europe/Madrid', year:'numeric', month:'2-digit', day:'2-digit',
    weekday:'short', hour:'2-digit', minute:'2-digit', hourCycle:'h23'
  });
  const estilo = document.createElement('style');
  estilo.textContent = `
    body.nadal-2026.nadal-fin {background:radial-gradient(ellipse at 15% 10%,#a34335 0%,transparent 45%),linear-gradient(135deg,#102f2a,#205b42 55%,#143c50)}
    body.nadal-fin .screen>header {border:2px solid #e6bd64;box-shadow:0 6px 25px #102d2855}
    body.nadal-fin .nadal-selo {color:#185343;font-size:clamp(20px,2.3vw,40px);gap:8px;line-height:1.04}
    body.nadal-fin .nadal-selo small {color:#8e3b2e;font-size:clamp(11px,1.15vw,19px)}
    body.nadal-fin .nadal-apalpador {display:none}
    .nadal-estrela {display:none}
    body.nadal-fin .nadal-estrela {display:block;font-size:clamp(25px,3vw,53px);color:#bf8624;flex:none}
    body.nadal-fin .nadal-luces i {height:13px;width:9px;animation-duration:2.5s}
    body.nadal-fin .nadal-luces i:nth-child(4n) {color:#b5ddff}
    body.nadal-fin .nadal-sorpresa:not([hidden]) {background:rgba(15,35,30,.76)}
    body.nadal-fin .nadal-sorpresa>div {position:relative;z-index:2;max-width:90vw;padding:26px 48px;background:linear-gradient(145deg,#174b3e,#0f332d);border:3px solid #efc96b;box-shadow:0 0 70px #dfb55d55,0 20px 70px #0006}
    body.nadal-fin .nadal-sorpresa strong {line-height:1.15;color:#fff4d7}
    .nadal-subescena {display:block;font-size:clamp(16px,2.15vw,30px);color:#ffe7a7;margin-top:12px;font-style:normal;line-height:1.2}
    .nadal-confeti {position:absolute;inset:0;overflow:hidden;pointer-events:none}
    .nadal-confeti i {position:absolute;top:-30px;width:8px;height:13px;border-radius:2px;animation:nadal-confeti 5s linear infinite}
    @keyframes nadal-confeti {to {transform:translate(50px,calc(100vh + 60px)) rotate(420deg)}}
    .nadal-proba {font:inherit;font-size:12px;font-weight:700;border:1px solid #174b3e;color:#174b3e;border-radius:7px;background:white;padding:5px 8px;cursor:pointer}
    .nadal-botons {display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap}
    /* Cabeceira compacta: o panel real ten só dúas columnas de ancho. */
    body.nadal-2026 .screen>header {grid-template-columns:minmax(0,1.15fr) minmax(0,.78fr) minmax(0,.95fr)!important;grid-template-rows:minmax(0,1fr)!important;gap:8px;align-items:center}
    body.nadal-2026 .screen>header .brand {min-width:0;gap:8px}
    body.nadal-2026 .screen>header .brand h1 {font-size:clamp(20px,2.4vw,36px);line-height:1.04}
    body.nadal-2026 .screen>header .brand p {font-size:clamp(10px,1vw,17px)}
    body.nadal-2026 .screen>header .brand .logo {width:clamp(40px,4.2vw,76px);height:auto;max-height:76px}
    body.nadal-2026 .screen>header #hora {font-size:clamp(32px,4.1vw,68px)}
    body.nadal-2026 .screen>header #data {font-size:clamp(11px,1.2vw,19px);line-height:1.15}
    body.nadal-2026 .nadal-cabeceira {height:auto;max-height:100%;min-width:0;gap:5px;text-align:right}
    body.nadal-2026 .nadal-apalpador {flex-basis:36px;height:36px}
    body.nadal-2026 .nadal-selo {font-size:clamp(16px,1.9vw,30px)!important}
    body.nadal-fin .screen>header {background:linear-gradient(110deg,#12483c,#0d322b)!important;border:2px solid #eac465}
    body.nadal-fin .screen>header .brand h1,body.nadal-fin .screen>header #hora {color:#fff3cb!important}
    body.nadal-fin .screen>header .brand p,body.nadal-fin .screen>header #data {color:#f5e3c1!important}
    body.nadal-fin .screen>header .brand .logo {background:#fffaf0;border-radius:12px;padding:3px}
    body.nadal-fin .nadal-selo {color:#ffdc81!important}
    body.nadal-fin .nadal-selo small {color:#fff5da!important}
    body.nadal-fin .nadal-musica,body.nadal-fin .nadal-proba {background:#fff1c8;color:#184639;border:0}
    body.nadal-fin .card:not(.extraescolares-tv) {border:2px solid #d5af59!important}
    body.nadal-fin .card h2 {color:#155344!important}
    body.nadal-fin .weather {background:linear-gradient(145deg,#134a41,#287a5c)!important}
    body.nadal-fin .weather h2 {color:#fff7d9!important}
    body.nadal-fin .extraescolares-tv {position:relative;overflow:hidden;padding:0!important;border:2px solid #f1c96a!important;background:#963d48!important;color:#fff4d5}
    body.nadal-fin .extraescolares-tv>*:not(.nadal-festa-card) {display:none!important}
    .nadal-festa-card {display:none}
    body.nadal-fin .nadal-festa-card {position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:clamp(8px,1.2vw,20px);gap:clamp(3px,.5vw,9px);overflow:hidden;background:radial-gradient(ellipse at 50% 0%,#d98d58 0%,transparent 62%),linear-gradient(145deg,#a13c49,#671d36);isolation:isolate}
    .nadal-festa-card::before,.nadal-festa-card::after {content:"✦";position:absolute;color:#ffd880;font-size:clamp(27px,4vw,65px);opacity:.45;z-index:-1;animation:nadal-lume 3s ease-in-out infinite alternate}
    .nadal-festa-card::before {left:4%;top:5%}.nadal-festa-card::after {right:4%;bottom:3%;animation-delay:-1.6s}
    .nadal-festa-card .festa-data {font-size:clamp(11px,1vw,17px);font-weight:900;letter-spacing:.075em;color:#ffe4a3;text-transform:uppercase}
    .nadal-festa-card .festa-icon {font-size:clamp(25px,4.2vh,58px);line-height:1;letter-spacing:.16em;color:#ffdd85}
    .nadal-festa-card .festa-titulo {font-weight:950;font-size:clamp(25px,3vw,49px);line-height:.98;color:#fff6d8;text-shadow:0 3px 15px #48162966}
    .nadal-festa-card .festa-texto {font-weight:800;font-size:clamp(13px,1.45vw,23px);line-height:1.12;color:#fff2d6}
    .nadal-festa-card .festa-linha {width:70%;height:2px;background:linear-gradient(90deg,transparent,#ffd675,transparent)}
    @media(max-width:1100px){body.nadal-2026 .screen>header {padding-inline:6px;gap:5px}body.nadal-2026 .nadal-selo {gap:4px}body.nadal-2026 .nadal-estrela {display:none!important}body.nadal-2026 .nadal-botons {gap:3px}body.nadal-2026 .nadal-musica,body.nadal-2026 .nadal-proba {font-size:10px;padding:4px 5px}}
    @media(prefers-reduced-motion:reduce){.nadal-confeti{display:none}.nadal-festa-card::before,.nadal-festa-card::after{animation:none}}
  `;
  document.head.append(estilo);

  let panel, cabeceira, sorpresa, musica, audio, temporizador, selo, botons, botonProba;
  let quereMusica = false, ultimaEscena = '', modoEspecial = false, indiceProba = 0;
  let sonAta = 0, festaCard = null;
  function nota(n, t, dur = .32, vol = .08, tipo = 'sine') {
    const osc = audio.createOscillator(), gain = audio.createGain();
    osc.type=tipo; osc.frequency.value=440*2**((n-69)/12);
    gain.gain.setValueAtTime(.0001,t);
    gain.gain.exponentialRampToValueAtTime(vol,t+.025);
    gain.gain.exponentialRampToValueAtTime(.0001,t+dur);
    osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+dur+.02);
  }
  function campa(n,t,d=.65,v=.075){
    nota(n,t,d,v);nota(n+12,t,d*.7,v*.19);nota(n+19,t,d*.46,v*.1);
  }
  function percusion(t, dur=.13, vol=.025){
    const len=Math.ceil(audio.sampleRate*dur), buffer=audio.createBuffer(1,len,audio.sampleRate), data=buffer.getChannelData(0);
    for(let i=0;i<len;i++) data[i]=(Math.random()*2-1)*Math.pow(1-i/len,3);
    const fonte=audio.createBufferSource(), filtro=audio.createBiquadFilter(), gain=audio.createGain();
    fonte.buffer=buffer;filtro.type='bandpass';filtro.frequency.value=3200;filtro.Q.value=.7;
    gain.gain.value=vol;fonte.connect(filtro).connect(gain).connect(audio.destination);fonte.start(t);
  }
  // Motivos instrumentais orixinais: non dependen de Internet nin de gravacións externas.
  function tocar(motivo='habitual'){
    if(!quereMusica || audio?.state!=='running') return;
    if(audio.currentTime < sonAta) return;
    const t=audio.currentTime+.035;
    const frase=(notes,paso=.26,vol=.075)=>notes.forEach((n,i)=>{if(n!==null)campa(n,t+i*paso,paso*1.9,vol)});
    const acordes=(notes,paso=.65)=>notes.forEach((n,i)=>campa(n,t+i*paso,.9,.045));
    let segundos=3;
    switch(motivo){
      case 'fanfarria':
        frase([72,76,79,84,79,81,83,84],.25);acordes([48,55,60],.75);break;
      case 'muineira':
      case 'muineira2': {
        const notes=motivo==='muineira'?[74,76,78,81,78,76,74,78,81,79,76,74]:[76,79,81,83,81,79,74,76,79,76,74,72];
        frase(notes,.22,.07);for(let i=0;i<12;i++)percusion(t+i*.22,.12,i%3===0?.045:.018);
        [50,57,50,57].forEach((n,i)=>nota(n,t+i*.66,.5,.055,'triangle'));break;
      }
      case 'estrelas':
        frase([84,88,91,88,86,83,79,84],.31,.055);break;
      case 'cascabeis':
        frase([79,79,76,79,81,79,76,72],.25,.06);for(let i=0;i<10;i++)percusion(t+i*.23,.17,.04);break;
      case 'palmas':
        frase([72,76,79,76,74,77,79,72],.3,.075);for(let i=0;i<8;i++)percusion(t+i*.3,.1,i%2===0?.04:.018);break;
      case 'arrolo':
        frase([67,72,76,74,72,69,67,72],.42,.06);acordes([48,55,48],1.1);segundos=4.2;break;
      case 'campas':
        frase([72,79,84,76,81,84,79,72],.36,.075);segundos=3.7;break;
      case 'final':
        frase([72,76,79,84,83,81,79,76,77,79,83,84],.27,.075);
        [48,55,53,55,60].forEach((n,i)=>nota(n,t+i*.64,.7,.065,'triangle'));
        for(let i=0;i<12;i++)percusion(t+i*.27,.14,i%3===0?.04:.02);
        segundos=4;break;
      default:
        [72,76,79,81,79,76,74,72].forEach((n,i)=>nota(n,t+i*.21,.38,.09));
        segundos=2;
    }
    sonAta=audio.currentTime+segundos;
  }
  async function cambiarMusica(){
    const boton=musica;boton.disabled=true;
    try{
      if(quereMusica){quereMusica=false;await audio.suspend();}
      else{
        const AudioCtx=window.AudioContext||window.webkitAudioContext;
        if(!AudioCtx)throw Error('Audio non dispoñible');
        audio??=new AudioCtx();await audio.resume();
        if(boton!==musica)return;
        if(audio.state!=='running')throw Error('Audio suspendido');
        quereMusica=true;
        sonAta=0;tocar(modoEspecial?'fanfarria':'habitual');
      }
      boton.textContent=quereMusica?'🔊 Silenciar sons':'🔇 Activar sons';
      boton.setAttribute('aria-pressed',String(quereMusica));
    }catch{quereMusica=false;boton.textContent='Volver activar os sons';boton.setAttribute('aria-pressed','false');}
    finally{boton.disabled=false;}
  }
  function montar(){
    panel=document.createElement('div');panel.className='nadal-panel';
    panel.innerHTML=`
      <div class="nadal-luces" aria-hidden="true"></div>
      <div class="nadal-neve" aria-hidden="true"></div>
      <div class="nadal-selo"><span class="nadal-apalpador" aria-hidden="true"><i></i></span><span class="nadal-estrela" aria-hidden="true">✦</span><span class="nadal-texto-selo">Bo Nadal!<small>O Apalpador · Colexio Ludy</small></span></div>
      <div class="nadal-sorpresa" hidden aria-hidden="true"><aside class="nadal-confeti" hidden></aside><div><span></span><strong></strong><em class="nadal-subescena"></em></div></div>
      <button class="nadal-musica" type="button" aria-pressed="false">🔇 Activar sons</button>`;
    const luces=panel.querySelector('.nadal-luces'),neve=panel.querySelector('.nadal-neve'),confeti=panel.querySelector('.nadal-confeti');
    for(let i=0;i<32;i++)luces.append(document.createElement('i'));
    for(let i=0;i<30;i++){
      const f=document.createElement('i');
      f.style.left=`${(i*37)%100}%`;f.style.width=`${3+i%4}px`;f.style.animationDuration=`${10+i%9}s`;f.style.animationDelay=`-${(i*1.7)%17}s`;neve.append(f);
    }
    const cores=['#f0ca6c','#ee9c91','#a8e4ba','#c5e3ff'];
    for(let i=0;i<38;i++){
      const f=document.createElement('i');f.style.left=`${(i*29)%100}%`;f.style.background=cores[i%cores.length];f.style.animationDelay=`-${(i*.37)%5}s`;f.style.animationDuration=`${4+i%4}s`;confeti.append(f);
    }
    sorpresa=panel.querySelector('.nadal-sorpresa');musica=panel.querySelector('.nadal-musica');
    musica.addEventListener('click',cambiarMusica);
    cabeceira=document.createElement('div');cabeceira.className='nadal-cabeceira';
    selo=panel.querySelector('.nadal-selo');botons=document.createElement('div');botons.className='nadal-botons';
    botons.append(musica);cabeceira.append(selo,botons);
    if(proba){
      botonProba=document.createElement('button');botonProba.className='nadal-proba';botonProba.type='button';botonProba.textContent='Probar seguinte aviso';
      botonProba.addEventListener('click',()=>{lanzar([...despedida.values()][indiceProba++%despedida.size],true);});botons.append(botonProba);
    }
    document.querySelector('.screen > header').append(cabeceira);
    const lateral=document.querySelector('.extraescolares-tv');
    if(lateral){
      festaCard=document.createElement('div');festaCard.className='nadal-festa-card';
      festaCard.innerHTML='<div class="festa-data">Luns 21 de decembro · Festival de Nadal</div><div class="festa-icon" aria-hidden="true">✦ ♫ ✦</div><div class="festa-titulo">Arrolos e<br>soños</div><div class="festa-linha"></div><div class="festa-texto">Feliz fin de trimestre!</div>';
      lateral.append(festaCard);
    }
    document.body.append(panel);document.body.classList.add('nadal-2026');
  }
  function tema(especialActivo,hora){
    modoEspecial=especialActivo;
    document.body.classList.toggle('nadal-fin',especialActivo);
    const texto=selo.querySelector('.nadal-texto-selo');
    const remate=!proba&&hora>='14:00';
    const titulo=especialActivo?(remate?'Felices vacacións!':'Feliz fin de trimestre!'):'Bo Nadal!';
    const subtitulo=especialActivo?(remate?'Bo Nadal e feliz 2027!':'21 de decembro · Bo Nadal!'):'O Apalpador · Colexio Ludy';
    if(festaCard){const msg=festaCard.querySelector('.festa-texto');const wanted=remate?'Bo Nadal e feliz 2027!':'Feliz fin de trimestre!';if(msg.textContent!==wanted)msg.textContent=wanted;}
    if(texto.firstChild?.nodeValue!==titulo)texto.firstChild.nodeValue=titulo;
    if(texto.querySelector('small').textContent!==subtitulo)texto.querySelector('small').textContent=subtitulo;
  }
  function retirar(){
    clearTimeout(temporizador);
    panel.remove();cabeceira.remove();if(festaCard){festaCard.remove();festaCard=null;}document.body.classList.remove('nadal-2026','nadal-fin');
    panel=cabeceira=sorpresa=musica=selo=botons=botonProba=null;quereMusica=false;sonAta=0;
    if(audio){audio.close().catch(()=>{});audio=null;}
  }
  function lanzar(escena, especialActivo){
    sorpresa.querySelector('div > span').textContent=escena[0];
    sorpresa.querySelector('strong').textContent=escena[1];
    sorpresa.querySelector('.nadal-subescena').textContent=escena[2]||'';
    sorpresa.querySelector('.nadal-confeti').hidden=!especialActivo;
    sorpresa.hidden=false;
    clearTimeout(temporizador);temporizador=setTimeout(()=>{if(sorpresa)sorpresa.hidden=true;},especialActivo?6500:4400);
    tocar(escena[3]||'habitual');
  }
  function revisar(){
    const {year,month,day,weekday,hour,minute}=Object.fromEntries(reloxo.formatToParts(new Date()).map(({type,value})=>[type,value]));
    const data=`${year}-${month}-${day}`,hora=`${hour}:${minute}`;
    if(!proba&&(data<inicio||data>fin)){if(panel)retirar();return;}
    if(!panel)montar();
    const especialActivo=proba||data===especial;
    tema(especialActivo,hora);
    if(proba)return; // A proba nunca dispara nin grava avisos reais.
    const escena=(especialActivo?despedida:escenas).get(hora);
    if(!escena||weekday==='Sat'||weekday==='Sun'||festivos.has(data))return;
    const clave=`${data} ${hora}`;
    if(ultimaEscena===clave)return;
    ultimaEscena=clave;
    try{
      if(sessionStorage.getItem('nadal-ultima-escena')===clave)return;
      sessionStorage.setItem('nadal-ultima-escena',clave);
    }catch{}
    lanzar(escena,especialActivo);
  }
  revisar();setInterval(revisar,1000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)revisar();});
})();
