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
    @media(prefers-reduced-motion:reduce){.nadal-confeti{display:none}}
  `;
  document.head.append(estilo);

  let panel, cabeceira, sorpresa, musica, audio, temporizador, selo, botons, botonProba;
  let quereMusica = false, ultimaEscena = '', modoEspecial = false, indiceProba = 0;
  let sonAta = 0;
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
    document.body.append(panel);document.body.classList.add('nadal-2026');
  }
  function tema(especialActivo,hora){
    modoEspecial=especialActivo;
    document.body.classList.toggle('nadal-fin',especialActivo);
    const texto=selo.querySelector('.nadal-texto-selo');
    const remate=!proba&&hora>='14:00';
    const titulo=especialActivo?(remate?'Felices vacacións!':'Bo Nadal!'):'Bo Nadal!';
    const subtitulo=especialActivo?(remate?'Feliz 2027 · Colexio Ludy':'Arrolos e soños · Feliz fin de trimestre'):'O Apalpador · Colexio Ludy';
    if(texto.firstChild?.nodeValue!==titulo)texto.firstChild.nodeValue=titulo;
    if(texto.querySelector('small').textContent!==subtitulo)texto.querySelector('small').textContent=subtitulo;
  }
  function retirar(){
    clearTimeout(temporizador);
    panel.remove();cabeceira.remove();document.body.classList.remove('nadal-2026','nadal-fin');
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
