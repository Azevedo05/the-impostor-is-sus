import { Category } from '../../types/game';

export const transportationCategory: Category = {
  id: 'transportation',
  color: '#4DD0E1', // Teal
  iconName: 'car',
  pt: { name: 'Meios de Transporte' },
  en: { name: 'Transportation' },
  words: [
    {
      id: 't1',
      pt: { word: 'Comboio', undercover: 'Metro', clues: ['Nostalgia', 'Rotina', 'Paisagem', 'Pontualidade'] },
      en: { word: 'Train', undercover: 'Subway', clues: ['Nostalgia', 'Routine', 'Landscape', 'Punctuality'] }
    },
    {
      id: 't2',
      pt: { word: 'Autocarro', undercover: 'Elétrico', clues: ['Rotina', 'Paciência', 'Comunidade', 'Espera'] },
      en: { word: 'Bus', undercover: 'Tram', clues: ['Routine', 'Patience', 'Community', 'Waiting'] }
    },
    {
      id: 't3',
      pt: { word: 'Avião', undercover: 'Helicóptero', clues: ['Ansiedade', 'Sonho', 'Distância', 'Pressa'] },
      en: { word: 'Airplane', undercover: 'Helicopter', clues: ['Anxiety', 'Dream', 'Distance', 'Haste'] }
    },
    {
      id: 't4',
      pt: { word: 'Barco', undercover: 'Navio', clues: ['Aventura', 'Liberdade', 'Serenidade', 'Horizonte'] },
      en: { word: 'Boat', undercover: 'Ship', clues: ['Adventure', 'Freedom', 'Serenity', 'Horizon'] }
    },
    {
      id: 't5',
      pt: { word: 'Bicicleta', undercover: 'Trotineta', clues: ['Liberdade', 'Esforço', 'Simplicidade', 'Infância'] },
      en: { word: 'Bicycle', undercover: 'Scooter', clues: ['Freedom', 'Effort', 'Simplicity', 'Childhood'] }
    },
    {
      id: 't6',
      pt: { word: 'Carro', undercover: 'Mota', clues: ['Independência', 'Rotina', 'Responsabilidade', 'Liberdade'] },
      en: { word: 'Car', undercover: 'Motorbike', clues: ['Independence', 'Routine', 'Responsibility', 'Freedom'] }
    },
    {
      id: 't7',
      pt: { word: 'Metro', undercover: 'Comboio', clues: ['Rotina', 'Pressa', 'Anonimato', 'Rapidez'] },
      en: { word: 'Subway', undercover: 'Train', clues: ['Routine', 'Haste', 'Anonymity', 'Speed'] }
    },
    {
      id: 't8',
      pt: { word: 'Mota', undercover: 'Bicicleta', clues: ['Adrenalina', 'Liberdade', 'Risco', 'Velocidade'] },
      en: { word: 'Motorbike', undercover: 'Bicycle', clues: ['Adrenaline', 'Freedom', 'Risk', 'Speed'] }
    },
    {
      id: 't9',
      pt: { word: 'Submarino', undercover: 'Barco', clues: ['Isolamento', 'Profundidade', 'Silêncio', 'Mistério'] },
      en: { word: 'Submarine', undercover: 'Boat', clues: ['Isolation', 'Depth', 'Silence', 'Mystery'] }
    },
    {
      id: 't10',
      pt: { word: 'Foguetão', undercover: 'Satélite', clues: ['Ambição', 'Fronteira', 'Futuro', 'Ciência'] },
      en: { word: 'Rocket', undercover: 'Satellite', clues: ['Ambition', 'Frontier', 'Future', 'Science'] }
    }
  ]
};
