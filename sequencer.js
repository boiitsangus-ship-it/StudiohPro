/**
 * Sequencer
 * Manages beat sequencing and playback
 */

class Sequencer {
    constructor() {
        this.bpm = 120;
        this.steps = 16;
        this.isPlaying = false;
        this.currentStep = 0;
        this.grid = {};
        this.sounds = ['kick', 'snare', 'hihat-closed', 'clap', 'tom-high', 'tom-mid', 'tom-low', 'cymbal'];
        this.playbackInterval = null;
        this.stepDuration = this.calculateStepDuration();

        this.initializeGrid();
    }

    initializeGrid() {
        this.sounds.forEach(sound => {
            this.grid[sound] = new Array(this.steps).fill(false);
        });
    }

    calculateStepDuration() {
        // Duration of each step in milliseconds
        // 4 beats per measure, 4 steps per beat = 16 steps per measure
        const beatDuration = (60 / this.bpm) * 1000;
        return beatDuration / 4;
    }

    setBPM(bpm) {
        this.bpm = Math.max(60, Math.min(200, bpm));
        this.stepDuration = this.calculateStepDuration();
    }

    toggleStep(sound, step) {
        if (this.grid[sound] && step < this.steps) {
            this.grid[sound][step] = !this.grid[sound][step];
            return this.grid[sound][step];
        }
    }

    getStep(sound, step) {
        return this.grid[sound] && this.grid[sound][step] ? true : false;
    }

    play() {
        if (this.isPlaying) return;
        this.isPlaying = true;

        const playNextStep = () => {
            // Play sounds for current step
            this.sounds.forEach(sound => {
                if (this.getStep(sound, this.currentStep)) {
                    audioEngine.playSound(sound);
                }
            });

            this.currentStep = (this.currentStep + 1) % this.steps;
            this.onStepChange?.(this.currentStep);
        };

        playNextStep();
        this.playbackInterval = setInterval(playNextStep, this.stepDuration);
    }

    stop() {
        if (this.playbackInterval) {
            clearInterval(this.playbackInterval);
        }
        this.isPlaying = false;
        this.currentStep = 0;
        this.onStepChange?.(this.currentStep);
    }

    clear() {
        this.initializeGrid();
        this.onGridChange?.();
    }
}

const sequencer = new Sequencer();