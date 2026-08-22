import { Category } from '../../types/game';

export const sportsCategory: Category = {
  id: 'sports',
  color: '#FFD54F', // Yellow
  iconName: 'football',
  pt: { name: 'Desportos' },
  en: { name: 'Sports' },
  words: [
    {
      id: 's1',
      pt: { word: 'Futebol', undercover: 'Futsal', clues: ['Paixão', 'Comunidade', 'Rivalidade', 'Emoção'] },
      en: { word: 'Football', undercover: 'Futsal', clues: ['Passion', 'Community', 'Rivalry', 'Emotion'] }
    },
    {
      id: 's2',
      pt: { word: 'Ténis', undercover: 'Padel', clues: ['Concentração', 'Elegância', 'Rivalidade', 'Precisão'] },
      en: { word: 'Tennis', undercover: 'Padel', clues: ['Concentration', 'Elegance', 'Rivalry', 'Precision'] }
    },
    {
      id: 's3',
      pt: { word: 'Natação', undercover: 'Polo Aquático', clues: ['Solidão', 'Disciplina', 'Repetição', 'Respiração'] },
      en: { word: 'Swimming', undercover: 'Water Polo', clues: ['Solitude', 'Discipline', 'Repetition', 'Breathing'] }
    },
    {
      id: 's4',
      pt: { word: 'Ciclismo', undercover: 'Atletismo', clues: ['Resistência', 'Liberdade', 'Solidão', 'Superação'] },
      en: { word: 'Cycling', undercover: 'Athletics', clues: ['Endurance', 'Freedom', 'Solitude', 'Overcoming'] }
    },
    {
      id: 's5',
      pt: { word: 'Basquetebol', undercover: 'Voleibol', clues: ['Altura', 'Ritmo', 'Espetáculo', 'Coletivo'] },
      en: { word: 'Basketball', undercover: 'Volleyball', clues: ['Height', 'Rhythm', 'Spectacle', 'Teamwork'] }
    },
    {
      id: 's6',
      pt: { word: 'Surf', undercover: 'Bodyboard', clues: ['Liberdade', 'Paciência', 'Conexão', 'Adrenalina'] },
      en: { word: 'Surfing', undercover: 'Bodyboarding', clues: ['Freedom', 'Patience', 'Connection', 'Adrenaline'] }
    },
    {
      id: 's7',
      pt: { word: 'Atletismo', undercover: 'Ciclismo', clues: ['Superação', 'Disciplina', 'Solidão', 'Precisão'] },
      en: { word: 'Athletics', undercover: 'Cycling', clues: ['Overcoming', 'Discipline', 'Solitude', 'Precision'] }
    },
    {
      id: 's8',
      pt: { word: 'Boxe', undercover: 'Karaté', clues: ['Coragem', 'Disciplina', 'Resiliência', 'Confronto'] },
      en: { word: 'Boxing', undercover: 'Karate', clues: ['Courage', 'Discipline', 'Resilience', 'Clash'] }
    },
    {
      id: 's9',
      pt: { word: 'Xadrez', undercover: 'Damas', clues: ['Paciência', 'Previsão', 'Silêncio', 'Intelecto'] },
      en: { word: 'Chess', undercover: 'Checkers', clues: ['Patience', 'Foresight', 'Silence', 'Intellect'] }
    },
    {
      id: 's10',
      pt: { word: 'Fórmula 1', undercover: 'MotoGP', clues: ['Velocidade', 'Risco', 'Engenharia', 'Pressão'] },
      en: { word: 'Formula 1', undercover: 'MotoGP', clues: ['Speed', 'Risk', 'Engineering', 'Pressure'] }
    }
  ]
};
