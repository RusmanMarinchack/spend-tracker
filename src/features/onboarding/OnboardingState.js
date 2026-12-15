import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { createContext, useContext, useEffect, useState } from 'react';
import { Alert } from 'react-native';

const completionKey = 'spendtracker.onboarding.completed';
const preferencesKey = 'spendtracker.preferences';
export const currencySymbols = { UAH: '₴', USD: '$', EUR: '€' };
const defaults = { language: 'uk', currency: 'UAH' };
const OnboardingContext = createContext(null);

export function OnboardingProvider({ children }) {
  const [completed, setCompleted] = useState(null);

  const [preferences, setPreferences] = useState(defaults);

  useEffect(() => {
    let active = true;
    async function load() {
      const [completion, stored] = await Promise.allSettled([
        AsyncStorage.getItem(completionKey),
        AsyncStorage.getItem(preferencesKey),
      ]);
      if (!active) return;

      if (stored.status === 'fulfilled' && stored.value) {
        try {
          const saved = JSON.parse(stored.value);
          setPreferences({
            language: saved?.language === 'en' ? 'en' : 'uk',
            currency: Object.hasOwn(currencySymbols, saved?.currency) ? saved.currency : 'UAH',
          });
        } catch {
          // Use the defaults if the saved preferences are invalid.
        }
      }
      setCompleted(completion.status === 'fulfilled' && completion.value === 'true');
    }

    load();
    return () => { active = false; };
  }, []);

  async function complete() {
    await AsyncStorage.setItem(completionKey, 'true');
    setCompleted(true);
  }

  async function savePreferences(next) {
    await AsyncStorage.setItem(preferencesKey, JSON.stringify(next));
    setPreferences(next);
  }

  return (
    <OnboardingContext.Provider value={{ completed, complete, preferences, savePreferences }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  return useContext(OnboardingContext);
}

export function useFinishOnboarding() {
  const { complete } = useOnboarding();
  const [saving, setSaving] = useState(false);

  async function finish() {
    if (saving) return;

    setSaving(true);
    try {
      await complete();
      router.dismissTo('/');
    } catch {
      Alert.alert('Не вдалося зберегти', 'Спробуй ще раз.');
    } finally {
      setSaving(false);
    }
  }

  return { finish, saving };
}
