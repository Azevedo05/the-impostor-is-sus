import { Category } from '../../types/game';

export const locationsCategory: Category = {
  id: 'locations',
  color: '#EF5350', // Red/Coral
  iconName: 'map-pin',
  pt: { name: 'Lugares e Espaços' },
  en: { name: 'Locations & Places' },
  words: [
    {
      id: 'l1',
      pt: { word: 'Praia', undercover: 'Piscina', clues: ['Liberdade', 'Escape', 'Nostalgia', 'Renovação'] },
      en: { word: 'Beach', undercover: 'Swimming Pool', clues: ['Freedom', 'Escape', 'Nostalgia', 'Renewal'] }
    },
    {
      id: 'l2',
      pt: { word: 'Hospital', undercover: 'Clínica', clues: ['Esperança', 'Ansiedade', 'Vulnerabilidade', 'Urgência'] },
      en: { word: 'Hospital', undercover: 'Clinic', clues: ['Hope', 'Anxiety', 'Vulnerability', 'Urgency'] }
    },
    {
      id: 'l3',
      pt: { word: 'Escola', undercover: 'Universidade', clues: ['Nostalgia', 'Disciplina', 'Formação', 'Amizade'] },
      en: { word: 'School', undercover: 'University', clues: ['Nostalgia', 'Discipline', 'Education', 'Friendship'] }
    },
    {
      id: 'l4',
      pt: { word: 'Cinema', undercover: 'Teatro', clues: ['Escape', 'Fantasia', 'Emoção', 'Silêncio'] },
      en: { word: 'Cinema', undercover: 'Theatre', clues: ['Escape', 'Fantasy', 'Emotion', 'Silence'] }
    },
    {
      id: 'l5',
      pt: { word: 'Aeroporto', undercover: 'Estação', clues: ['Ansiedade', 'Despedida', 'Expectativa', 'Pressa'] },
      en: { word: 'Airport', undercover: 'Train Station', clues: ['Anxiety', 'Farewell', 'Expectation', 'Haste'] }
    },
    {
      id: 'l6',
      pt: { word: 'Biblioteca', undercover: 'Livraria', clues: ['Silêncio', 'Refúgio', 'Conhecimento', 'Introspeção'] },
      en: { word: 'Library', undercover: 'Bookshop', clues: ['Silence', 'Refuge', 'Knowledge', 'Introspection'] }
    },
    {
      id: 'l7',
      pt: { word: 'Restaurante', undercover: 'Café', clues: ['Convívio', 'Indulgência', 'Celebração', 'Partilha'] },
      en: { word: 'Restaurant', undercover: 'Café', clues: ['Socializing', 'Indulgence', 'Celebration', 'Sharing'] }
    },
    {
      id: 'l8',
      pt: { word: 'Igreja', undercover: 'Capela', clues: ['Fé', 'Silêncio', 'Comunidade', 'Reflexão'] },
      en: { word: 'Church', undercover: 'Chapel', clues: ['Faith', 'Silence', 'Community', 'Reflection'] }
    },
    {
      id: 'l9',
      pt: { word: 'Estádio', undercover: 'Pavilhão', clues: ['Paixão', 'Euforia', 'Rivalidade', 'Coletivo'] },
      en: { word: 'Stadium', undercover: 'Arena', clues: ['Passion', 'Euphoria', 'Rivalry', 'Crowd'] }
    },
    {
      id: 'l10',
      pt: { word: 'Supermercado', undercover: 'Mercearia', clues: ['Rotina', 'Escolha', 'Abundância', 'Praticidade'] },
      en: { word: 'Supermarket', undercover: 'Grocery Store', clues: ['Routine', 'Choice', 'Abundance', 'Practicality'] }
    },
    {
      id: 'l11',
      pt: { word: 'Cemitério', undercover: 'Igreja', clues: ['Saudade', 'Paz', 'Memória', 'Respeito'] },
      en: { word: 'Cemetery', undercover: 'Church', clues: ['Longing', 'Peace', 'Memory', 'Respect'] }
    },
    {
      id: 'l12',
      pt: { word: 'Discoteca', undercover: 'Bar', clues: ['Euforia', 'Ritmo', 'Noite', 'Descontração'] },
      en: { word: 'Nightclub', undercover: 'Pub', clues: ['Euphoria', 'Rhythm', 'Night', 'Unwinding'] }
    }
  ]
};
