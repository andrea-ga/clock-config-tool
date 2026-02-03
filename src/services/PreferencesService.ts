/**
 * Preferences Service
 * Manages user preferences and settings
 */

interface Preferences {
  theme: 'light' | 'dark';
  autoSave: boolean;
  showValidationWarnings: boolean;
  lastDeviceFamily: 'tc4' | 'tc3';
}

const PREFERENCES_KEY = 'user_preferences';

const defaultPreferences: Preferences = {
  theme: 'light',
  autoSave: true,
  showValidationWarnings: true,
  lastDeviceFamily: 'tc4',
};

export class PreferencesService {
  /**
   * Load preferences from localStorage
   */
  static loadPreferences(): Preferences {
    try {
      const stored = localStorage.getItem(PREFERENCES_KEY);
      if (!stored) {
        return defaultPreferences;
      }
      return { ...defaultPreferences, ...JSON.parse(stored) };
    } catch (error) {
      console.error('Failed to load preferences:', error);
      return defaultPreferences;
    }
  }

  /**
   * Save preferences to localStorage
   */
  static savePreferences(preferences: Preferences): void {
    try {
      localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
    } catch (error) {
      console.error('Failed to save preferences:', error);
    }
  }

  /**
   * Update a specific preference
   */
  static updatePreference<K extends keyof Preferences>(
    key: K,
    value: Preferences[K]
  ): void {
    const preferences = this.loadPreferences();
    preferences[key] = value;
    this.savePreferences(preferences);
  }

  /**
   * Reset preferences to defaults
   */
  static resetPreferences(): void {
    this.savePreferences(defaultPreferences);
  }
}

export type { Preferences };