import { Category } from '../../types/game';

export const natureCategory: Category = {
  id: 'nature',
  color: '#4DD0E1', // Teal
  iconName: 'sun',
  pt: { name: 'Natureza e Clima' },
  en: { name: 'Nature & Weather' },
  words: [
    {
      id: 'n1',
      pt: { word: 'Sol', undercover: 'Lua', clues: ['Vida', 'Energia', 'Esperança', 'Calor'] },
      en: { word: 'Sun', undercover: 'Moon', clues: ['Life', 'Energy', 'Hope', 'Heat'] }
    },
    {
      id: 'n2',
      pt: { word: 'Chuva', undercover: 'Neve', clues: ['Melancolia', 'Renovação', 'Tristeza', 'Purificação'] },
      en: { word: 'Rain', undercover: 'Snow', clues: ['Melancholy', 'Renewal', 'Sadness', 'Purification'] }
    },
    {
      id: 'n3',
      pt: { word: 'Neve', undercover: 'Granizo', clues: ['Silêncio', 'Pureza', 'Magia', 'Imobilidade'] },
      en: { word: 'Snow', undercover: 'Hail', clues: ['Silence', 'Purity', 'Magic', 'Stillness'] }
    },
    {
      id: 'n4',
      pt: { word: 'Vento', undercover: 'Tempestade', clues: ['Mudança', 'Liberdade', 'Força', 'Imprevisibilidade'] },
      en: { word: 'Wind', undercover: 'Storm', clues: ['Change', 'Freedom', 'Force', 'Unpredictability'] }
    },
    {
      id: 'n5',
      pt: { word: 'Montanha', undercover: 'Colina', clues: ['Superação', 'Desafio', 'Grandeza', 'Perspetiva'] },
      en: { word: 'Mountain', undercover: 'Hill', clues: ['Overcoming', 'Challenge', 'Grandeur', 'Perspective'] }
    },
    {
      id: 'n6',
      pt: { word: 'Rio', undercover: 'Lago', clues: ['Passagem', 'Continuidade', 'Serenidade', 'Percurso'] },
      en: { word: 'River', undercover: 'Lake', clues: ['Passage', 'Continuity', 'Serenity', 'Course'] }
    },
    {
      id: 'n7',
      pt: { word: 'Floresta', undercover: 'Selva', clues: ['Mistério', 'Refúgio', 'Vida', 'Imensidão'] },
      en: { word: 'Forest', undercover: 'Jungle', clues: ['Mystery', 'Refuge', 'Life', 'Immensity'] }
    },
    {
      id: 'n8',
      pt: { word: 'Deserto', undercover: 'Praia', clues: ['Solidão', 'Resistência', 'Vastidão', 'Silêncio'] },
      en: { word: 'Desert', undercover: 'Beach', clues: ['Solitude', 'Endurance', 'Vastness', 'Silence'] }
    },
    {
      id: 'n9',
      pt: { word: 'Vulcão', undercover: 'Montanha', clues: ['Fúria', 'Instabilidade', 'Poder', 'Despertar'] },
      en: { word: 'Volcano', undercover: 'Mountain', clues: ['Fury', 'Instability', 'Power', 'Awakening'] }
    },
    {
      id: 'n10',
      pt: { word: 'Arco-íris', undercover: 'Aurora', clues: ['Fé', 'Esperança', 'Fugacidade', 'Beleza'] },
      en: { word: 'Rainbow', undercover: 'Aurora', clues: ['Faith', 'Hope', 'Fleeting', 'Beauty'] }
    }
  ]
};
