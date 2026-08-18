# StudiohPro - Web Edition

A powerful browser-based beat-making application. Create, mix, and produce professional-quality beats directly in your web browser.

## Features

- **🎹 Beat Creation** - 8 drum pads (Kick, Snare, Hi-Hat, Clap, Toms, Cymbal)
- **🎼 16-Step Sequencer** - Create patterns and loops
- **🎚️ BPM Control** - Adjustable tempo from 60-200 BPM
- **🔊 Track Mixer** - Individual volume control for each drum sound
- **🎙️ Recording** - Record your beats and download as audio
- **⌨️ Keyboard Support** - Use QWER / ASDF keys to trigger pads
- **🎨 Modern UI** - Responsive dark theme design

## Quick Start

1. **Open in Browser** - Just open `index.html` in any modern web browser
2. **Click Drum Pads** - Click any pad to play a sound
3. **Create Sequences** - Click grid steps to add sounds to the 16-step sequencer
4. **Play** - Click the Play button to hear your beat
5. **Adjust** - Use the mixer to control individual track volumes
6. **Record** - Click Record to capture your performance, then download it

## Keyboard Shortcuts

| Key | Drum Sound |
|-----|------------|
| Q   | Kick |
| W   | Snare |
| E   | Hi-Hat |
| R   | Clap |
| A   | Tom Hi |
| S   | Tom Mid |
| D   | Tom Low |
| F   | Cymbal |

## Browser Support

- Chrome/Chromium
- Firefox
- Safari
- Edge

## Technology

- **Web Audio API** - For audio synthesis and playback
- **Vanilla JavaScript** - No frameworks needed
- **HTML5 & CSS3** - Responsive design

## File Structure

```
├── index.html       # Main HTML structure
├── styles.css       # Styling and responsive design
├── audio-engine.js  # Web Audio API implementation
├── sequencer.js     # Beat sequencing logic
├─�� ui.js           # User interface management
├── app.js          # Application initialization
└── README.md       # This file
```

## Deployment

To deploy to GitHub Pages:

1. Push this folder to a GitHub repository
2. Enable GitHub Pages in repository settings
3. Set source to `main` branch (or your branch)
4. Your app will be live at `https://<username>.github.io/<repo-name>/`

## License

Open source - Feel free to use and modify!

## Future Enhancements

- [ ] More drum sounds and instruments
- [ ] Effects (Reverb, Delay, EQ)
- [ ] Save/Load patterns
- [ ] MIDI support
- [ ] Different time signatures
- [ ] Pattern chaining