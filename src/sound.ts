// Sound, made in code with the browser's Web Audio (no sound files to download or license):
//   - a low street murmur outdoors, with now and then a distant horse and cart;
//   - the same murmur, muffled and quieter, indoors;
//   - a soft thud for doors and a two-note chime when the journal gets a new clue;
//   - footsteps: a sharp click on the cobbles outdoors, a hollow knock on wooden floors indoors;
//   - in the Red Lion: a murmur of voices (several talkers rising and falling) and now and then clinking glasses;
//   - by the river: water lapping against the quay, ropes creaking as the barges shift, and a distant ship's bell.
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
  let inPub = false;
  let clicks: AudioBuffer;          // short white noise, shared by footsteps and clinks (made once)
  let pub: GainNode;                // the Red Lion's voices, silent elsewhere
  const talkers: { gain: GainNode; next: number }[] = [];
  let nextClink = 0;
  let stepDistance = 0;             // metres walked since the last footstep
  let byRiver = false;
  let river: GainNode;              // the lapping water, silent away from the river
  let lap: GainNode;                // its loudness, rising and falling like small waves
  let nextLap = 0, nextCreak = 0, nextBell = 0;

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
    // White noise for crisp sounds (footsteps, clinks).
    clicks = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.3), ctx.sampleRate);
    const white = clicks.getChannelData(0);
    for (let i = 0; i < white.length; i++) white[i] = Math.random() * 2 - 1;
    // The pub: three "talkers", each a band of noise shaped like a voice (a low and a higher resonance),
    // whose loudness rises and falls like syllables and pauses (see update).
    pub = ctx.createGain();
    pub.gain.value = 0;
    pub.connect(master);
    for (const [low, high] of [[320, 900], [420, 1150], [560, 1500]]) {
      const voice = ctx.createBufferSource();
      voice.buffer = noiseBuffer(ctx, 3);
      voice.loop = true;
      voice.playbackRate.value = 6; // speeds the rumble up into the voice range
      const f1 = ctx.createBiquadFilter(); f1.type = "bandpass"; f1.frequency.value = low; f1.Q.value = 4;
      const f2 = ctx.createBiquadFilter(); f2.type = "bandpass"; f2.frequency.value = high; f2.Q.value = 5;
      const gain = ctx.createGain(); gain.gain.value = 0;
      voice.connect(f1).connect(gain); voice.connect(f2).connect(gain);
      gain.connect(pub);
      voice.start();
      talkers.push({ gain, next: 0 });
    }
    // The river: low rumbling noise, filtered to a watery slosh, whose loudness swells and falls (see update).
    river = ctx.createGain();
    river.gain.value = 0;
    river.connect(master);
    const water = ctx.createBufferSource();
    water.buffer = noiseBuffer(ctx, 5);
    water.loop = true;
    water.playbackRate.value = 2.2;
    const slosh = ctx.createBiquadFilter(); slosh.type = "bandpass"; slosh.frequency.value = 420; slosh.Q.value = 0.8;
    lap = ctx.createGain(); lap.gain.value = 0.2;
    water.connect(slosh).connect(lap).connect(river);
    water.start();
    applyPlace(0);
    nextCart = ctx.currentTime + 6;
  }
  window.addEventListener("pointerdown", start);
  window.addEventListener("keydown", start);

  function applyPlace(fade: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    muffle.frequency.setTargetAtTime(outdoors ? 520 : 180, t, fade || 0.01);
    // By the river the town is further off, so its murmur is quieter.
    ambience.gain.setTargetAtTime(byRiver ? 0.1 : outdoors ? 0.22 : inPub ? 0.05 : 0.08, t, fade || 0.01);
    pub.gain.setTargetAtTime(inPub ? 1 : 0, t, fade || 0.01);
    river.gain.setTargetAtTime(byRiver ? 1 : 0, t, fade || 0.01);
  }

  // By the river, every frame: the next wave against the quay, a rope creaking now and then, a far-off bell.
  function riverLife(t: number) {
    if (t >= nextLap) {
      // A small wave: the slosh swells, then falls back; sometimes a little slap against the stone.
      const peak = 0.25 + Math.random() * 0.35, length = 0.9 + Math.random() * 1.4;
      lap.gain.setTargetAtTime(peak, t, length * 0.25);
      lap.gain.setTargetAtTime(0.1, t + length * 0.5, length * 0.3);
      if (Math.random() < 0.4) burst(t + length * 0.35, 260 + Math.random() * 120, 0.05, 0.25);
      nextLap = t + length;
    }
    if (t >= nextCreak) {
      // A mooring rope taking the strain: a low, rough note bending down.
      const osc = ctx!.createOscillator(); osc.type = "sawtooth";
      const f = 150 + Math.random() * 90, length = 0.5 + Math.random() * 0.7;
      osc.frequency.setValueAtTime(f, t); osc.frequency.linearRampToValueAtTime(f * 0.7, t + length);
      const filter = ctx!.createBiquadFilter(); filter.type = "bandpass"; filter.frequency.value = 700; filter.Q.value = 6;
      const gain = ctx!.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.018, t + length * 0.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
      osc.connect(filter).connect(gain).connect(river);
      osc.start(t); osc.stop(t + length + 0.05);
      nextCreak = t + 5 + Math.random() * 9;
    }
    if (t >= nextBell) {
      // A ship's bell far down the river: two strokes, each a cluster of bell tones dying away slowly.
      for (const stroke of [0, 0.7]) for (const [ratio, volume] of [[1, 0.03], [2.76, 0.012], [5.4, 0.006]]) {
        tone(t + stroke, 520 * ratio, volume, 2.6 / Math.sqrt(ratio));
      }
      nextBell = t + 25 + Math.random() * 25;
    }
  }

  // A crisp click of white noise (footsteps, glass).
  function click(at: number, frequency: number, q: number, volume: number, length: number) {
    if (!ctx) return;
    const source = ctx.createBufferSource();
    source.buffer = clicks;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass"; filter.frequency.value = frequency; filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + length);
    source.connect(filter).connect(gain).connect(master);
    source.start(at, Math.random() * 0.2); source.stop(at + length + 0.02);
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

  // Called every frame: the pub's voices and glasses, and a distant horse and cart now and then outdoors.
  function update() {
    if (!ctx) return;
    if (byRiver) riverLife(ctx.currentTime);
    if (inPub) {
      const t = ctx.currentTime;
      for (const talker of talkers) {
        if (t < talker.next) continue;
        // A syllable (louder), a short gap, or now and then a longer pause.
        const pause = Math.random() < 0.12;
        const level = pause ? 0.0 : 0.012 + Math.random() * 0.03;
        talker.gain.gain.setTargetAtTime(level, t, 0.04);
        talker.next = t + (pause ? 0.6 + Math.random() * 1.4 : 0.09 + Math.random() * 0.18);
      }
      if (t >= nextClink) {
        // Two glasses touching: a bright ring, then a softer answer.
        const f = 2400 + Math.random() * 900;
        tone(t, f, 0.025, 0.35); tone(t, f * 1.51, 0.012, 0.25);
        tone(t + 0.09, f * 1.07, 0.015, 0.3);
        nextClink = t + 4 + Math.random() * 7;
      }
    }
    if (ctx.currentTime < nextCart) return;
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
    // The ring: a hum that rises and swells for a second and a half, a rush of air, then silence.
    jump() {
      if (!ctx) return;
      const t = ctx.currentTime;
      for (const [start, end, type] of [[55, 440, "sawtooth"], [110, 880, "sine"]] as [number, number, OscillatorType][]) {
        const osc = ctx.createOscillator();
        osc.type = type;
        osc.frequency.setValueAtTime(start, t);
        osc.frequency.exponentialRampToValueAtTime(end, t + 1.5);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(type === "sine" ? 0.12 : 0.05, t + 1.35);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.1); // (1.1) a longer tail, into the other side
        osc.connect(gain).connect(master);
        osc.start(t); osc.stop(t + 2.2);
      }
      for (let i = 0; i < 8; i++) burst(t + 1.2 + i * 0.07, 600 + i * 250, 0.08, 0.5);
    },
    // A new clue in the journal: two soft notes, rising.
    journal() {
      if (!ctx) return;
      const t = ctx.currentTime;
      tone(t, 660, 0.12, 0.5, "triangle");
      tone(t + 0.14, 990, 0.1, 0.7, "triangle");
    },
    // Outdoors = the open street; indoors = the murmur is muffled. pubVoices = we're in a pub.
    // riverSide = we're on the wharf (water, ropes and a far-off bell).
    setOutdoors(value: boolean, pubVoices = false, riverSide = false) {
      outdoors = value;
      inPub = pubVoices;
      byRiver = riverSide;
      if (ctx && riverSide) { nextLap = ctx.currentTime; nextCreak = ctx.currentTime + 3; nextBell = ctx.currentTime + 8; }
      applyPlace(0.4);
    },
    // The traveller's footsteps, every frame: speed in m/s. One step per half stride, the same stride the legs
    // use (player.ts: 1.5 m + 0.15 x speed per pair of steps), so the sound lands with the feet.
    footsteps(speed: number, dt: number) {
      if (!ctx || speed < 0.3) { stepDistance = 0.6; return; } // the first step comes soon after starting
      const stepLength = (1.5 + speed * 0.15) / 2;
      stepDistance += speed * dt;
      if (stepDistance < stepLength) return;
      stepDistance -= stepLength;
      const t = ctx.currentTime, loud = speed > 4.5 ? 1.4 : 1, vary = 0.85 + Math.random() * 0.3;
      if (outdoors) {
        click(t, 1700 * vary, 1.4, 0.07 * loud * vary, 0.045); // boot heel on stone
        click(t + 0.03, 900 * vary, 2, 0.03 * loud, 0.05);     // the sole following
      } else {
        click(t, 420 * vary, 2.5, 0.12 * loud * vary, 0.09);   // hollow boards
        tone(t, 95 * vary, 0.08 * loud, 0.12);
      }
    },
    isMuted: () => muted
  };
}
