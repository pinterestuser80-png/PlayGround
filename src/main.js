// Application bootstrap for Harris County Police Simulator.
import './style.css';
import { Game } from './game.js';

const boot = async () => {
  const game = new Game();
  window.game = game;
  try {
    await game.init();
  } catch (err) {
    console.error('Failed to start Harris County Police Simulator', err);
    const label = document.getElementById('loadingText');
    if (label) label.textContent = 'Unable to start the 3D engine on this device.';
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
