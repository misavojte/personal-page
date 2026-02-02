/**
 * Typography Style Guide for the Personal Website
 *
 * This file provides standardized typography classes to be used across components.
 * Use these constants to maintain consistent typographic hierarchy.
 */

// Headings
export const HEADING_ONE =
	'text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-800 dark:text-neutral-100';
export const HEADING_TWO =
	'text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-800 dark:text-neutral-100';
export const HEADING_THREE = 'text-xl font-semibold text-neutral-800 dark:text-neutral-100';
export const CARD_HEADING =
	'text-lg font-semibold text-neutral-800 dark:text-neutral-100 mb-1 transition-colors duration-200';
export const SECTION_FACT = 'text-xl font-semibold text-blue-600 sm:text-2xl';
export const SECTION_CATCHPHRASE =
	'text-2xl font-bold dark:text-neutral-100 text-neutral-800 sm:text-3xl mb-2 uppercase';

// Body Text
export const BODY_LARGE = 'text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed';
export const BODY_REGULAR = 'text-neutral-600 dark:text-neutral-300 leading-relaxed';
export const BODY_SMALL = 'text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed';

// Labels and Metadata
export const META_LABEL =
	'text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider';
export const BADGE =
	'px-3 py-1 text-xs font-medium text-blue-700 bg-blue-50 dark:bg-blue-900/30 rounded-lg';
export const DATE_BADGE =
	'bg-blue-50 dark:bg-blue-900/30 px-3 py-1 text-xs font-medium text-blue-700';

// Navigation and Interactive Elements
export const NAV_LINK =
	'text-neutral-700 dark:text-neutral-300 hover:text-blue-600 dark:hover:text-blue-400 font-semibold';
export const ACTION_LINK =
	'inline-flex items-center text-blue-700 group-hover:text-blue-600 text-sm font-medium';

// Buttons
export const BUTTON_LG =
	'h-10 w-fit py-1 text-base shrink-0 leading-none bg-blue-600 px-4 inline-flex items-center justify-center text-white font-semibold hover:bg-blue-700 transition-all duration-200 hover:scale-105 shadow-sm';
export const BUTTON_SM =
	'h-8 w-fit select-none text-sm py-1 shrink-0 leading-none bg-blue-600 px-4 inline-flex items-center justify-center text-white font-semibold hover:bg-blue-700 transition-all duration-200 hover:scale-105 shadow-sm';

/**
 * Usage examples:
 *
 * In a Svelte component:
 * ```
 * import { HEADING_ONE, BODY_REGULAR } from './styles/typography';
 *
 * <h1 class={HEADING_ONE}>Page Title</h1>
 * <p class={BODY_REGULAR}>Content paragraph...</p>
 * ```
 */
