/* K-POP DEMON HUNTER - WEB AUDIO API SYNTHESIZER */

class AudioEngine {
    constructor() {
        this.ctx = null;
        this.isMuted = false;
        this.bgmInterval = null;
        this.currentBgmType = null;
        this.tempo = 124; // Beats per minute (regular)
        this.stepIndex = 0;
        this.masterVolume = null;
    }

    init() {
        if (this.ctx) return; // Already initialized

        // Create Web Audio Context
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioContextClass();
        
        // Setup Master Gain
        this.masterVolume = this.ctx.createGain();
        this.masterVolume.gain.value = this.isMuted ? 0 : 0.6;
        this.masterVolume.connect(this.ctx.destination);
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.masterVolume) {
            this.masterVolume.gain.value = this.isMuted ? 0 : 0.6;
        }
        return this.isMuted;
    }

    playSFX(type) {
        this.init();
        if (this.isMuted || !this.ctx) return;

        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }

        const now = this.ctx.currentTime;

        switch (type) {
            case 'laser': // Sonic beam blast
                this.synthesizeLaser(now);
                break;
            case 'explosion': // Demon defeated
                this.synthesizeExplosion(now);
                break;
            case 'combo': // Combo count increment
                this.synthesizeComboChime(now);
                break;
            case 'damage': // Hero taking a hit
                this.synthesizeHit(now);
                break;
            case 'correct': // Correct quiz answer
                this.synthesizeQuizChime(now, true);
                break;
            case 'wrong': // Wrong quiz answer
                this.synthesizeQuizChime(now, false);
                break;
            case 'level_up': // Stage clear/Level increment
                this.synthesizeLevelUp(now);
                break;
            case 'gacha_open': // Pack rip and photocard sparkle
                this.synthesizeGachaOpen(now);
                break;
            case 'ability_ready': // Power meter 100% full
                this.synthesizeAbilityReady(now);
                break;
        }
    }

    // Dynamic Synth sound generators
    synthesizeLaser(time) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(450, time);
        // Quick pitch drop down to 80Hz
        osc.frequency.exponentialRampToValueAtTime(80, time + 0.12);

        gain.gain.setValueAtTime(0.2, time);
        gain.gain.exponentialRampToValueAtTime(0.01, time + 0.12);

        osc.connect(gain);
        gain.connect(this.masterVolume);
        
        osc.start(time);
        osc.stop(time + 0.13);
    }

    synthesizeExplosion(time) {
        // Exorcism particle blast (White Noise + Low Sweep)
        const bufferSize = this.ctx.sampleRate * 0.35; // 0.35s explosion
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noiseNode = this.ctx.createBufferSource();
        noiseNode.buffer = buffer;

        // Bandpass Filter to make it sound punchier
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1000, time);
        filter.frequency.exponentialRampToValueAtTime(80, time + 0.35);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.5, time);
        gain.gain.exponentialRampToValueAtTime(0.01, time + 0.35);

        noiseNode.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterVolume);

        noiseNode.start(time);
        noiseNode.stop(time + 0.36);
    }

    synthesizeComboChime(time) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        // Ascending harmonic chime
        osc.frequency.setValueAtTime(600, time);
        osc.frequency.setValueAtTime(800, time + 0.05);

        gain.gain.setValueAtTime(0.12, time);
        gain.gain.exponentialRampToValueAtTime(0.005, time + 0.15);

        osc.connect(gain);
        gain.connect(this.masterVolume);

        osc.start(time);
        osc.stop(time + 0.16);
    }

    synthesizeHit(time) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(120, time);
        osc.frequency.linearRampToValueAtTime(40, time + 0.25);

        gain.gain.setValueAtTime(0.4, time);
        gain.gain.exponentialRampToValueAtTime(0.01, time + 0.25);

        osc.connect(gain);
        gain.connect(this.masterVolume);

        osc.start(time);
        osc.stop(time + 0.26);
    }

    synthesizeQuizChime(time, isCorrect) {
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        gain.gain.setValueAtTime(0.2, time);
        gain.gain.exponentialRampToValueAtTime(0.01, time + 0.5);

        if (isCorrect) {
            // Bright cheerful Major chord arpeggio
            osc1.type = 'sine';
            osc1.frequency.setValueAtTime(523.25, time); // C5
            osc1.frequency.setValueAtTime(659.25, time + 0.1); // E5
            
            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(783.99, time + 0.05); // G5
            osc2.frequency.setValueAtTime(1046.50, time + 0.15); // C6
        } else {
            // Low disonant drone buzz
            osc1.type = 'sawtooth';
            osc1.frequency.setValueAtTime(146.83, time); // D3
            osc2.type = 'sawtooth';
            osc2.frequency.setValueAtTime(141.00, time); // Out of tune detune
        }

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(this.masterVolume);

        osc1.start(time);
        osc2.start(time);
        osc1.stop(time + 0.55);
        osc2.stop(time + 0.55);
    }

    synthesizeLevelUp(time) {
        // Multi-note sweeping victory synthwave fanfare
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C Major scale sweep
        notes.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, time + idx * 0.07);

            gain.gain.setValueAtTime(0.15, time + idx * 0.07);
            gain.gain.exponentialRampToValueAtTime(0.005, time + idx * 0.07 + 0.25);

            osc.connect(gain);
            gain.connect(this.masterVolume);

            osc.start(time + idx * 0.07);
            osc.stop(time + idx * 0.07 + 0.26);
        });
    }

    synthesizeAbilityReady(time) {
        // Holographic power rise sound
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(200, time);
        osc.frequency.exponentialRampToValueAtTime(1200, time + 0.5);

        gain.gain.setValueAtTime(0.02, time);
        gain.gain.linearRampToValueAtTime(0.2, time + 0.4);
        gain.gain.exponentialRampToValueAtTime(0.01, time + 0.5);

        osc.connect(gain);
        gain.connect(this.masterVolume);

        osc.start(time);
        osc.stop(time + 0.55);
    }

    synthesizeGachaOpen(time) {
        // Swooshing star sparkle sound
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, time);
        osc.frequency.linearRampToValueAtTime(1800, time + 0.6);

        // Tremolo vibrato effect using LFO simulation
        for (let i = 0; i < 12; i++) {
            osc.frequency.setValueAtTime(1200 + (i % 2 === 0 ? 100 : -100), time + 0.1 + i * 0.04);
        }

        gain.gain.setValueAtTime(0.15, time);
        gain.gain.exponentialRampToValueAtTime(0.005, time + 0.65);

        osc.connect(gain);
        gain.connect(this.masterVolume);

        osc.start(time);
        osc.stop(time + 0.7);
    }

    // PLAY SEQUENCED SYNTH BGM LOOP
    playBGM(type) {
        this.init();
        if (this.currentBgmType === type) return; // Already playing this track

        this.stopBGM();
        this.currentBgmType = type;

        if (this.isMuted) return;

        this.tempo = type === 'fever' ? 148 : 124; // Fever mode runs at high tempo!
        const intervalMs = (60 / this.tempo) * 1000 / 2; // Eighth notes
        
        this.stepIndex = 0;
        this.bgmInterval = setInterval(() => {
            if (this.ctx && this.ctx.state === 'suspended') {
                this.ctx.resume();
            }
            this.playBgmStep();
        }, intervalMs);
    }

    stopBGM() {
        if (this.bgmInterval) {
            clearInterval(this.bgmInterval);
            this.bgmInterval = null;
        }
        this.currentBgmType = null;
    }

    // Procedurally play one 8th note of the BGM loop
    playBgmStep() {
        if (!this.ctx || this.isMuted) return;
        const now = this.ctx.currentTime;
        const beatNum = this.stepIndex % 16;

        // BGM Core Chord Progressions: 
        // Normal: Am -> F -> C -> G (Classic progression)
        // Fever:  Am -> G -> F -> E (Intense energy)
        const roots = this.currentBgmType === 'fever' 
            ? [110.00, 110.00, 98.00, 98.00, 87.31, 87.31, 82.41, 82.41] // A2, G2, F2, E2 (8 steps each)
            : [110.00, 110.00, 87.31, 87.31, 130.81, 130.81, 98.00, 98.00]; // A2, F2, C3, G2

        const activeRoot = roots[Math.floor(this.stepIndex / 2) % roots.length];

        // 1. DYNAMIC BASS SYNTH
        // Play solid bass on steps 0, 2, 4, 6, 8, 10, 12, 14
        if (this.stepIndex % 2 === 0) {
            const bassOsc = this.ctx.createOscillator();
            const bassGain = this.ctx.createGain();
            bassOsc.type = 'sawtooth';
            bassOsc.frequency.setValueAtTime(activeRoot, now);
            
            // Subtle filter sweep for that authentic "acid/cyber" synthwave bass
            const filter = this.ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(activeRoot * 3, now);
            filter.frequency.exponentialRampToValueAtTime(activeRoot * 1.5, now + 0.15);

            bassGain.gain.setValueAtTime(0.08, now);
            bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

            bassOsc.connect(filter);
            filter.connect(bassGain);
            bassGain.connect(this.masterVolume);
            
            bassOsc.start(now);
            bassOsc.stop(now + 0.16);
        }

        // 2. KICK DRUM (RHYTHM BASE)
        // Classic Four-on-the-floor beat (steps 0, 4, 8, 12)
        if (beatNum % 4 === 0) {
            const kickOsc = this.ctx.createOscillator();
            const kickGain = this.ctx.createGain();
            kickOsc.type = 'sine';
            kickOsc.frequency.setValueAtTime(140, now);
            kickOsc.frequency.exponentialRampToValueAtTime(45, now + 0.08);

            kickGain.gain.setValueAtTime(0.3, now);
            kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

            kickOsc.connect(kickGain);
            kickGain.connect(this.masterVolume);
            
            kickOsc.start(now);
            kickOsc.stop(now + 0.11);
        }

        // 3. HI-HAT/SNARE COMPONENT
        // Hi-hat on off-beats (steps 2, 6, 10, 14), Snare clap on (steps 4, 12)
        if (beatNum % 4 === 2) {
            // Synthesize high-hat (quick bandpass noise burst)
            const hatOsc = this.ctx.createOscillator();
            const hatGain = this.ctx.createGain();
            hatOsc.type = 'triangle';
            hatOsc.frequency.setValueAtTime(10000, now); // extreme pitch

            hatGain.gain.setValueAtTime(0.015, now);
            hatGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

            hatOsc.connect(hatGain);
            hatGain.connect(this.masterVolume);
            hatOsc.start(now);
            hatOsc.stop(now + 0.04);
        }

        // 4. RETRO TECH K-POP LEAD HOOK
        // We'll sequence a catchy arpeggiated lead on the 8th steps
        const melodies = this.currentBgmType === 'fever'
            ? [440.00, 523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77] // A minor / A Aeolian scales (Fever)
            : [440.00, 493.88, 523.25, 587.33, 659.25, 783.99, 880.00, 1046.50]; // A Minor Pentatonic / C Major (Normal)
        
        // Define a rhythmic sequence of step modifiers (only play on select beats)
        const playLeadSteps = [1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0];
        if (playLeadSteps[beatNum] === 1) {
            const leadOsc = this.ctx.createOscillator();
            const leadGain = this.ctx.createGain();
            
            // Choose a note index based on step pattern
            const noteIndex = (beatNum * 3 + Math.floor(this.stepIndex / 16)) % melodies.length;
            const frequency = melodies[noteIndex];

            leadOsc.type = 'triangle';
            leadOsc.frequency.setValueAtTime(frequency, now);

            leadGain.gain.setValueAtTime(0.04, now);
            leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

            leadOsc.connect(leadGain);
            leadGain.connect(this.masterVolume);

            leadOsc.start(now);
            leadOsc.stop(now + 0.13);
        }

        this.stepIndex++;
    }
}

// Instantiate global audio engine
const audio = new AudioEngine();
