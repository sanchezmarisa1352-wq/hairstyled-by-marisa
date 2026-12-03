let active = null;

export function stopLessonReading() {
  active?.();
}

function speechChunks(paragraphs) {
  return paragraphs.flatMap(paragraph => {
    const words = paragraph.trim().split(/\s+/);
    const result = [];
    let chunk = '';
    for (const word of words) {
      if (chunk.length + word.length > 220 && chunk) {
        result.push(chunk);
        chunk = '';
      }
      chunk += (chunk ? ' ' : '') + word;
      if (chunk.length >= 110 && /[.!?][”"']?$/.test(word)) {
        result.push(chunk);
        chunk = '';
      }
    }
    if (chunk) result.push(chunk);
    return result;
  }).filter(Boolean);
}

export function lessonReader(paragraphs) {
  const player = document.createElement('section');
  player.className = 'lesson-reader';
  player.setAttribute('aria-label','Lesson read aloud');
  const engine = window.speechSynthesis;
  const play = Object.assign(document.createElement('button'),{
    type:'button',textContent:'Read chapter aloud',className:'lesson-reader-play'
  });
  if (!engine || !window.SpeechSynthesisUtterance) {
    const message = document.createElement('span');
    message.setAttribute('role','status');
    play.onclick = () => {
      message.textContent = 'This browser cannot play chapter audio. Open the classroom in Safari or use your device’s screen-reading feature.';
    };
    player.append(play,message);
    return player;
  }
  const title = document.createElement('strong');
  title.textContent = 'Chapter audio';
  const stop = Object.assign(document.createElement('button'),{type:'button',textContent:'Stop',disabled:true});
  const speed = document.createElement('select');
  speed.setAttribute('aria-label','Reading speed');
  for (const rate of [.8,1,1.15,1.3]) speed.append(new Option(rate+'×',rate));
  speed.value = '1';
  const status = document.createElement('span');
  status.setAttribute('role','status');
  const chunks = speechChunks(paragraphs);
  let position = 0;
  let token = 0;
  let currentUtterance = null;
  let playing = false;
  let paused = false;
  function reset(message = '') {
    token++;
    playing = false;
    paused = false;
    position = 0;
    currentUtterance = null;
    if (active === reset) {
      active = null;
      engine.cancel();
      if (engine.paused) engine.resume();
    }
    play.textContent = 'Read chapter aloud';
    stop.disabled = true;
    status.textContent = message;
  }
  function speakNext(id) {
    if (id !== token || !playing) return;
    if (position === chunks.length) {
      reset('Lesson finished.');
      return;
    }
    const utterance = new SpeechSynthesisUtterance(chunks[position]);
    currentUtterance = utterance;
    utterance.lang = 'en-US';
    utterance.rate = Number(speed.value);
    utterance.onend = () => {
      if (id !== token || currentUtterance !== utterance) return;
      position++;
      speakNext(id);
    };
    utterance.onerror = () => {
      if (id === token && currentUtterance === utterance) reset('Audio stopped. Tap Read chapter aloud to try again.');
    };
    engine.speak(utterance);
  }
  play.onclick = () => {
    if (playing && !paused) {
      engine.pause();
      paused = true;
      play.textContent = 'Resume';
      status.textContent = 'Paused.';
      return;
    }
    if (playing) {
      engine.resume();
      paused = false;
      play.textContent = 'Pause';
      status.textContent = 'Reading.';
      return;
    }
    stopLessonReading();
    active = reset;
    playing = true;
    play.textContent = 'Pause';
    stop.disabled = false;
    status.textContent = 'Reading.';
    speakNext(++token);
  };
  stop.onclick = () => reset('Stopped.');
  player.append(title,play,stop,speed,status);
  return player;
}

if (typeof window !== 'undefined') window.addEventListener('pagehide',stopLessonReading);
