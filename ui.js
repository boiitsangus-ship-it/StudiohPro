/**
 * UI Manager
 * Handles all UI interactions and updates
 */

class UIManager {
    constructor() {
        this.pads = document.querySelectorAll('.pad');
        this.sequencerGrid = document.getElementById('sequencer-grid');
        this.mixerGrid = document.getElementById('mixer-grid');

        this.setupPads();
        this.setupSequencerGrid();
        this.setupMixer();
        this.setupControls();
        this.setupSequencerCallbacks();
    }

    setupPads() {
        this.pads.forEach(pad => {
            pad.addEventListener('click', () => {
                const sound = pad.dataset.sound;
                audioEngine.playSound(sound);
                this.animatePad(pad);
            });

            // Keyboard support
            pad.dataset.key = this.getKeyFromPad(pad.dataset.pad);
        });
    }

    getKeyFromPad(padIndex) {
        const keys = ['q', 'w', 'e', 'r', 'a', 's', 'd', 'f'];
        return keys[padIndex];
    }

    animatePad(pad) {
        pad.classList.add('active');
        setTimeout(() => pad.classList.remove('active'), 100);
    }

    setupSequencerGrid() {
        this.repopulateSequencerGrid();
    }

    repopulateSequencerGrid() {
        this.sequencerGrid.innerHTML = '';
        
        for (let sound of sequencer.sounds) {
            for (let step = 0; step < sequencer.steps; step++) {
                const stepEl = document.createElement('div');
                stepEl.className = 'step';
                stepEl.dataset.step = step;
                stepEl.dataset.sound = sound;

                if (sequencer.getStep(sound, step)) {
                    stepEl.classList.add('active');
                }

                stepEl.addEventListener('click', () => {
                    const isActive = sequencer.toggleStep(sound, step);
                    stepEl.classList.toggle('active', isActive);
                });

                this.sequencerGrid.appendChild(stepEl);
            }
        }
    }

    setupMixer() {
        sequencer.sounds.forEach((sound, idx) => {
            const channel = document.createElement('div');
            channel.className = 'mixer-channel';
            channel.innerHTML = `
                <label>${sound.replace('-', ' ').toUpperCase()}</label>
                <input type="range" min="0" max="100" value="80" class="mixer-slider" data-sound="${sound}">
                <div class="level">80%</div>
            `;

            const slider = channel.querySelector('input');
            const levelDisplay = channel.querySelector('.level');

            slider.addEventListener('input', (e) => {
                const value = e.target.value;
                audioEngine.setTrackVolume(sound, value);
                levelDisplay.textContent = value + '%';
            });

            this.mixerGrid.appendChild(channel);
        });
    }

    setupControls() {
        // BPM Control
        const bpmSlider = document.getElementById('bpm-slider');
        const bpmInput = document.getElementById('bpm-input');
        const bpmDisplay = document.getElementById('bpm-display');

        bpmSlider.addEventListener('input', (e) => {
            const bpm = parseInt(e.target.value);
            sequencer.setBPM(bpm);
            bpmInput.value = bpm;
            bpmDisplay.textContent = bpm + ' BPM';
        });

        bpmInput.addEventListener('input', (e) => {
            const bpm = parseInt(e.target.value);
            sequencer.setBPM(bpm);
            bpmSlider.value = bpm;
            bpmDisplay.textContent = bpm + ' BPM';
        });

        // Volume Control
        const volumeSlider = document.getElementById('volume-slider');
        const volumeDisplay = document.getElementById('volume-display');

        volumeSlider.addEventListener('input', (e) => {
            const volume = parseInt(e.target.value);
            audioEngine.setMasterVolume(volume);
            volumeDisplay.textContent = volume + '%';
        });

        // Sequencer Controls
        document.getElementById('play-btn').addEventListener('click', () => {
            sequencer.play();
        });

        document.getElementById('stop-btn').addEventListener('click', () => {
            sequencer.stop();
        });

        document.getElementById('clear-btn').addEventListener('click', () => {
            sequencer.clear();
            this.repopulateSequencerGrid();
        });

        // Recording Controls
        document.getElementById('record-btn').addEventListener('click', () => {
            audioEngine.startRecording();
            document.getElementById('recording-status').classList.add('active');
            document.getElementById('recording-status').textContent = '● Recording...';
        });

        document.getElementById('stop-record-btn').addEventListener('click', () => {
            audioEngine.stopRecording();
            document.getElementById('recording-status').classList.remove('active');
            document.getElementById('recording-status').textContent = 'Recording stopped - Ready to download';
        });

        document.getElementById('download-btn').addEventListener('click', () => {
            audioEngine.downloadRecording();
        });

        // Reset button
        document.getElementById('reset-btn').addEventListener('click', () => {
            sequencer.stop();
            sequencer.clear();
            this.repopulateSequencerGrid();
        });
    }

    setupSequencerCallbacks() {
        sequencer.onStepChange = (step) => {
            // Update visual indicator for current playing step
            document.querySelectorAll('.step.playing').forEach(el => {
                el.classList.remove('playing');
            });

            const currentSteps = document.querySelectorAll(`[data-step="${step}"]`);
            currentSteps.forEach(el => {
                el.classList.add('playing');
            });
        };

        sequencer.onGridChange = () => {
            this.repopulateSequencerGrid();
        };
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    const keys = ['q', 'w', 'e', 'r', 'a', 's', 'd', 'f'];
    const keyIndex = keys.indexOf(e.key.toLowerCase());
    if (keyIndex !== -1) {
        const sound = sequencer.sounds[keyIndex];
        audioEngine.playSound(sound);
        const pad = document.querySelector(`[data-sound="${sound}"]`);
        if (pad) {
            const ui = document.querySelector('body').uiManager || new UIManager();
            ui.animatePad(pad);
        }
    }
});