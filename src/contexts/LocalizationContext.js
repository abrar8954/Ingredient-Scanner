import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, } from 'react';
import { NativeModules, Platform } from 'react-native';
import LocalizedStrings from 'react-native-localization';
import { en, id, ro, ru, sp, pt, vi, es } from '../utils/translations';

export const LocalizationContext = createContext({});
export let translations = new LocalizedStrings({
  en,
  id,
  ro,
  ru,
  sp,
  pt,
  vi,
  es,
});
const localStorageKey = {
    localization : "LOCALIZATION",
};

const LocalizationContextProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = React.useState('en');
  const deviceLanguage =
    Platform.OS === 'ios'
      ? NativeModules.SettingsManager.settings.AppleLocale ||
        NativeModules.SettingsManager.settings.AppleLanguages[0] //iOS 13
      : NativeModules.I18nManager.localeIdentifier;

  const getLanguageKey = (key) => {
    if (key) {
      let mapKeys = key.split('/');

      let currentObject = translations;
      if (currentObject) {
        for (let i = 0; i < mapKeys.length; i++) {
          currentObject = currentObject[mapKeys[i]];
        }
      }
      return currentObject;
    }
  };


  const setLanguage = (lang) => {
    setCurrentLanguage(lang);
    translations.setLanguage(lang);
    AsyncStorage.setItem(localStorageKey.localization, lang);
  };

  const getLanguage = () => {
    let currentLanguage = translations.getLanguage();
    return currentLanguage;
  };

  React.useEffect(() => {
    AsyncStorage.getItem(localStorageKey.localization).then((res) => {
      if (!res) {
        // if (true) {
        res =
          deviceLanguage.slice(0, 2) == 'in'
            ? 'id'
            : deviceLanguage.slice(0, 2);
      }
      setCurrentLanguage(res);

      setLanguage(res);
    });
  }, []);

  return (
    <LocalizationContext.Provider
      value={{
        translations,
        currentLanguage,
        getLanguageKey,
        setLanguage,
        getLanguage,
      }}>
      {children}
    </LocalizationContext.Provider>
  );
};

export default LocalizationContextProvider;

export const useTranslation = () => {
  const {
    translations,
    currentLanguage,
    getLanguageKey,
    setLanguage,
    getLanguage,
  } = React.useContext(LocalizationContext);

  return {
    translations,
    currentLanguage,
    getLanguageKey,
    setLanguage,
    getLanguage,
  };
};
