/**
 * Audio Engine
 * Handles all audio generation and playback using Web Audio API
 */

class AudioEngine {
    constructor() {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        this.masterGain = this.audioContext.createGain();
        this.masterGain.connect(this.audioContext.destination);
        this.masterGain.gain.value = 0.7;

        // Track gains for mixer
        this.trackGains = {};
        this.initializeTrackGains();

        // Recording
        this.mediaRecorder = null;
        this.recordedChunks = [];
        this.isRecording = false;
    }

    initializeTrackGains() {
        const sounds = ['kick', 'snare', 'hihat-closed', 'clap', 'tom-high', 'tom-mid', 'tom-low', 'cymbal'];
        sounds.forEach(sound => {
            const gain = this.audioContext.createGain();
            gain.connect(this.masterGain);
            gain.gain.value = 0.8;
            this.trackGains[sound] = gain;
        });
    }

    setMasterVolume(percent) {
        this.masterGain.gain.value = percent / 100;
    }

    setTrackVolume(sound, percent) {
        if (this.trackGains[sound]) {
            this.trackGains[sound].gain.value = percent / 100;
        }
    }

    playSound(sound) {
        switch (sound) {
            case 'kick':
                this.playKick();
                break;
            case 'snare':
                this.playSnare();
                break;
            case 'hihat-closed':
                this.playHihat();
                break;
            case 'clap':
                this.playClap();
                break;
            case 'tom-high':
                this.playTom(200);
                break;
            case 'tom-mid':
                this.playTom(150);
                break;
            case 'tom-low':
                this.playTom(100);
                break;
            case 'cymbal':
                this.playCymbal();
                break;
        }
    }

    playKick() {
        const now = this.audioContext.currentTime;
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();

        osc.connect(gain);
        gain.connect(this.trackGains['kick']);

        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(0.01, now + 0.5);
        gain.gain.setValueAtTime(1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

        osc.start(now);
        osc.stop(now + 0.5);
    }

    playSnare() {
        const now = this.audioContext.currentTime;
        const filter = this.audioContext.createBiquadFilter();
        const gain = this.audioContext.createGain();
        const noise = this.audioContext.createBufferSource();

        // Create noise buffer
        const bufferSize = this.audioContext.sampleRate * 0.2;
        const noiseBuffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }

        noise.buffer = noiseBuffer;
        filter.type = 'highpass';
        filter.frequency.value = 1000;

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.trackGains['snare']);

        gain.gain.setValueAtTime(1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

        noise.start(now);
        noise.stop(now + 0.2);
    }

    playHihat() {
        const now = this.audioContext.currentTime;
        const filter = this.audioContext.createBiquadFilter();
        const gain = this.audioContext.createGain();
        const noise = this.audioContext.createBufferSource();

        const bufferSize = this.audioContext.sampleRate * 0.1;
        const noiseBuffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }

        noise.buffer = noiseBuffer;
        filter.type = 'highpass';
        filter.frequency.value = 8000;

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.trackGains['hihat-closed']);

        gain.gain.setValueAtTime(0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

        noise.start(now);
        noise.stop(now + 0.1);
    }

    playClap() {
        const now = this.audioContext.currentTime;
        const filter = this.audioContext.createBiquadFilter();
        const gain = this.audioContext.createGain();
        const noise = this.audioContext.createBufferSource();

        const bufferSize = this.audioContext.sampleRate * 0.15;
        const noiseBuffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }

        noise.buffer = noiseBuffer;
        filter.type = 'bandpass';
        filter.frequency.value = 2000;
        filter.Q.value = 2;

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.trackGains['clap']);

        gain.gain.setValueAtTime(1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

        noise.start(now);
        noise.stop(now + 0.15);
    }

    playTom(frequency) {
        const now = this.audioContext.currentTime;
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        const sound = frequency === 200 ? 'tom-high' : frequency === 150 ? 'tom-mid' : 'tom-low';

        osc.connect(gain);
        gain.connect(this.trackGains[sound]);

        osc.frequency.setValueAtTime(frequency, now);
        osc.frequency.exponentialRampToValueAtTime(50, now + 0.2);
        gain.gain.setValueAtTime(1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

        osc.start(now);
        osc.stop(now + 0.2);
    }

    playCymbal() {
        const now = this.audioContext.currentTime;
        const osc = this.audioContext.createOscillator();
        const filter = this.audioContext.createBiquadFilter();
        const gain = this.audioContext.createGain();

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.trackGains['cymbal']);

        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(50, now + 0.4);
        
        filter.type = 'highpass';
        filter.frequency.value = 5000;

        gain.gain.setValueAtTime(0.8, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

        osc.start(now);
        osc.stop(now + 0.4);
    }

    startRecording() {
        this.recordedChunks = [];
        const destination = this.audioContext.createMediaStreamAudioDestinationNode();
        this.masterGain.disconnect();
        this.masterGain.connect(destination);
        this.masterGain.connect(this.audioContext.destination);

        this.mediaRecorder = new MediaRecorder(destination.stream);
        this.mediaRecorder.ondataavailable = (e) => {
            this.recordedChunks.push(e.data);
        };
        this.mediaRecorder.start();
        this.isRecording = true;
    }

    stopRecording() {
        if (this.mediaRecorder && this.isRecording) {
            this.mediaRecorder.stop();
            this.isRecording = false;
        }
    }

    downloadRecording() {
        const blob = new Blob(this.recordedChunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `beat-${Date.now()}.webm`;
        a.click();
        URL.revokeObjectURL(url);
    }
}

const audioEngine = new AudioEngine();