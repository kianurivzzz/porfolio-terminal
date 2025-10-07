import { initSequentialAnimations, initCursorBlink } from './animations.js';
import { createMatrixRain, initGlitchEffects, initParticleSystem, initProjectCardEffects } from './effects.js';
import * as translationsModule from './translations.js';
import * as commandLineModule from './commandLine.js';
import * as contactFormModule from './contactForm.js';

// Make modules available globally for cross-module communication
window.translationsModule = translationsModule;
window.commandLineModule = commandLineModule;
window.contactFormModule = contactFormModule;

document.addEventListener('DOMContentLoaded', function () {
	// Set initial language and page title
	document.title = translationsModule.translations[translationsModule.currentLanguage].title;

	// Matrix Rain Effect
	createMatrixRain();

	// Initialize sequential section animations
	initSequentialAnimations();

	// Add glitch effects
	initGlitchEffects();

	// Initialize particle system
	initParticleSystem();

	// Initialize cursor blink
	initCursorBlink();

	// Initialize project card effects
	initProjectCardEffects();
});