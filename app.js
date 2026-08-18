/**
 * Main App
 * Initialize the application
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log('🎵 StudiohPro Web Edition - Initializing...');
    
    // Initialize managers
    const ui = new UIManager();
    document.querySelector('body').uiManager = ui;
    
    console.log('✅ StudiohPro ready to use!');
    console.log('Keyboard shortcuts: Q-W-E-R (top row), A-S-D-F (bottom row)');
});