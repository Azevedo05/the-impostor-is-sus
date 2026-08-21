import { Language } from '../types/game';
import { ptPT, enUS } from './translations';

export const getTranslation = (lang: Language) => {
  return lang === 'pt-PT' ? ptPT : enUS;
};

export const t = (lang: Language, key: keyof typeof ptPT, params?: Record<string, string | number>): string => {
  const dict = getTranslation(lang);
  let str = dict[key] || ptPT[key] || key;
  if (params) {
    Object.keys(params).forEach((paramKey) => {
      str = str.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(params[paramKey]));
    });
  }
  return str;
};
