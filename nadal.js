(() => {
  const inicio = '2026-12-07';
  const fin = '2026-12-21';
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
  const reloxo = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit',
    weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });

  let panel, cabeceira, sorpresa, musica, audio, temporizador;
  let quereMusica = false;
  let ultimaEscena = '';

  function tocar() {
    if (!quereMusica || audio?.state !== 'running') return;
    const inicioMelodia = audio.currentTime;
    // Unha frase curta, cun son suave de campás.
    [72, 76, 79, 81, 79, 76, 74, 72].forEach((nota, i) => {
      const comezo = inicioMelodia + i * 0.21;
      const ton = audio.createOscillator();
      const volume = audio.createGain();
      ton.type = 'sine';
      ton.frequency.value = 440 * 2 ** ((nota - 69) / 12);
      volume.gain.setValueAtTime(0.001, comezo);
      volume.gain.exponentialRampToValueAtTime(0.09, comezo + 0.02);
      volume.gain.exponentialRampToValueAtTime(0.001, comezo + 0.38);
      ton.connect(volume).connect(audio.destination);
      ton.start(comezo);
      ton.stop(comezo + 0.4);
    });
  }

  async function cambiarMusica() {
    const boton = musica;
    boton.disabled = true;
    try {
      if (quereMusica) {
        quereMusica = false;
        await audio.suspend();
      } else {
        audio ??= new AudioContext();
        await audio.resume();
        if (boton !== musica) return;
        quereMusica = true;
        tocar();
      }
      boton.textContent = quereMusica ? 'Silenciar música' : 'Activar música';
    } catch {
      quereMusica = false;
      boton.textContent = 'Volver intentar activar a música';
    } finally {
      boton.disabled = false;
    }
  }

  function montar() {
    panel = document.createElement('div');
    panel.className = 'nadal-panel';
    panel.innerHTML = `
      <div class="nadal-luces" aria-hidden="true"></div>
      <div class="nadal-neve" aria-hidden="true"></div>
      <div class="nadal-selo">
        <span class="nadal-apalpador" aria-hidden="true"><i></i></span>
        <span>Bo Nadal!<small>O Apalpador · Colexio Ludy</small></span>
      </div>
      <div class="nadal-sorpresa" hidden aria-hidden="true">
        <div><span></span><strong></strong></div>
      </div>
      <button class="nadal-musica" type="button">Activar música</button>`;
    const luces = panel.querySelector('.nadal-luces');
    const neve = panel.querySelector('.nadal-neve');
    for (let i = 0; i < 24; i++) luces.append(document.createElement('i'));
    for (let i = 0; i < 30; i++) {
      const folerpa = document.createElement('i');
      folerpa.style.left = `${(i * 37) % 100}%`;
      folerpa.style.width = `${3 + i % 4}px`;
      folerpa.style.animationDuration = `${10 + i % 9}s`;
      folerpa.style.animationDelay = `-${(i * 1.7) % 17}s`;
      neve.append(folerpa);
    }
    sorpresa = panel.querySelector('.nadal-sorpresa');
    musica = panel.querySelector('.nadal-musica');
    musica.addEventListener('click', cambiarMusica);
    cabeceira = document.createElement('div');
    cabeceira.className = 'nadal-cabeceira';
    cabeceira.append(panel.querySelector('.nadal-selo'), musica);
    document.querySelector('.screen > header').append(cabeceira);
    document.body.append(panel);
    document.body.classList.add('nadal-2026');
  }

  function retirar() {
    clearTimeout(temporizador);
    panel.remove();
    cabeceira.remove();
    document.body.classList.remove('nadal-2026');
    panel = cabeceira = sorpresa = musica = null;
    quereMusica = false;
    if (audio) {
      audio.close().catch(() => {});
      audio = null;
    }
  }

  function revisar() {
    const {year, month, day, weekday, hour, minute} = Object.fromEntries(
      reloxo.formatToParts(new Date()).map(({type, value}) => [type, value])
    );
    const data = `${year}-${month}-${day}`;
    if (data < inicio || data > fin) {
      if (panel) retirar();
      return;
    }

    if (!panel) montar();
    const hora = `${hour}:${minute}`;
    const escena = escenas.get(hora);
    if (!escena || weekday === 'Sat' || weekday === 'Sun' || festivos.has(data)) return;

    const clave = `${data} ${hora}`;
    if (ultimaEscena === clave) return;
    ultimaEscena = clave;
    try {
      if (sessionStorage.getItem('nadal-ultima-escena') === clave) return;
      sessionStorage.setItem('nadal-ultima-escena', clave);
    } catch {
      // A deduplicación en memoria tamén funciona sen almacenamento.
    }
    sorpresa.querySelector('span').textContent = escena[0];
    sorpresa.querySelector('strong').textContent = escena[1];
    sorpresa.hidden = false;
    clearTimeout(temporizador);
    temporizador = setTimeout(() => { sorpresa.hidden = true; }, 4400);
    tocar();
  }

  revisar();
  setInterval(revisar, 1000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) revisar();
  });
})();
