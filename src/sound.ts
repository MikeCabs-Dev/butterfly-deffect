// Sound, made in code with the browser's Web Audio (no sound files to download or license):
//   - a low street murmur outdoors, with now and then a distant horse and cart;
//   - the same murmur, muffled and quieter, indoors;
//   - a soft thud for doors and a two-note chime when the journal gets a new clue.
// Browsers only allow sound after the player's first tap or key, so nothing plays before that.
// The SOUND button (or the M key) mutes it, and the choice is remembered.

const MUTE_KEY = "butterfly-deffect-muted";

export function createSound() {
  let ctx: AudioContext | null = null;
  let master: GainNode;
  let ambience: GainNode;
  let muffle: BiquadFilterNode;
  let outdoors = true;
  let muted = localStorage.getItem(MUTE_KEY) === "1";
  let nextCart = 0; // when the next distant horse and cart goes by (seconds, audio clock)

  const button = document.getElementById("sound-button") as HTMLButtonElement;
  const showButton = () => { button.textContent = muted ? "SOUND OFF" : "SOUND ON"; };
  showButton();

  // Brown noise: a soft, low rumble, like a city heard from a distance.
  function noiseBuffer(context: AudioContext, seconds: number) {
    const buffer = context.createBuffer(1, context.sampleRate * seconds, context.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      data[i] = last * 3.5;
    }
    return buffer;
  }

  // Started by the first tap or key.
  function start() {
    if (ctx) return;
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return; // no Web Audio: the game simply stays silent
    ctx = new Ctx();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 1;
    master.connect(ctx.destination);
    // The murmur: looping noise through a low-pass filter (lower when indoors = muffled).
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer(ctx, 4);
    source.loop = true;
    muffle = ctx.createBiquadFilter();
    muffle.type = "lowpass";
    ambience = ctx.createGain();
    source.connect(muffle).connect(ambience).connect(master);
    source.start();
    applyPlace(0);
    nextCart = ctx.currentTime + 6;
  }
  window.addEventListener("pointerdown", start);
  window.addEventListener("keydown", start);

  function applyPlace(fade: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    muffle.frequency.setTargetAtTime(outdoors ? 520 : 180, t, fade || 0.01);
    ambience.gain.setTargetAtTime(outdoors ? 0.22 : 0.08, t, fade || 0.01);
  }

  // A short burst of filtered noise (used for hoof clops and the door's knock).
  function burst(at: number, frequency: number, volume: number, length: number) {
    if (!ctx) return;
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer(ctx, 0.2);
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass"; filter.frequency.value = frequency; filter.Q.value = 3;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + length);
    source.connect(filter).connect(gain).connect(master);
    source.start(at); source.stop(at + length + 0.05);
  }
  // A short tone (used for the door's thud and the journal chime).
  function tone(at: number, frequency: number, volume: number, length: number, type: OscillatorType = "sine") {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    osc.type = type; osc.frequency.value = frequency;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(volume, at + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(gain).connect(master);
    osc.start(at); osc.stop(at + length + 0.05);
  }

  // Called every frame: schedules a distant horse and cart now and then, outdoors only.
  function update() {
    if (!ctx || ctx.currentTime < nextCart) return;
    if (outdoors) {
      const t = ctx.currentTime;
      for (let i = 0; i < 10; i++) {
        const fade = Math.sin((i / 9) * Math.PI);  // louder in the middle, as it passes
        burst(t + i * 0.32, 1300, 0.05 * fade + 0.005, 0.06);
        burst(t + i * 0.32 + 0.13, 1100, 0.04 * fade + 0.005, 0.06);
      }
    }
    nextCart = ctx.currentTime + 14 + Math.random() * 12;
  }

  function setMuted(value: boolean) {
    muted = value;
    localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
    showButton();
    if (ctx) master.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.05);
  }
  button.addEventListener("click", (e) => { e.stopPropagation(); start(); setMuted(!muted); });
  window.addEventListener("keydown", (e) => { if (e.code === "KeyM") setMuted(!muted); });

  return {
    update,
    // Going through a door: a wooden knock and a low thud.
    door() {
      if (!ctx) return;
      const t = ctx.currentTime;
      burst(t, 450, 0.25, 0.12);
      tone(t, 70, 0.35, 0.3);
    },
    // A new clue in the journal: two soft notes, rising.
    journal() {
      if (!ctx) return;
      const t = ctx.currentTime;
      tone(t, 660, 0.12, 0.5, "triangle");
      tone(t + 0.14, 990, 0.1, 0.7, "triangle");
    },
    // Outdoors = the open street; indoors = the murmur is muffled.
    setOutdoors(value: boolean) {
      outdoors = value;
      applyPlace(0.4);
    },
    isMuted: () => muted
  };
}
