import { Category } from '../../types/game';

export const foodCategory: Category = {
  id: 'food',
  color: '#4DD0E1', // Teal
  iconName: 'fast-food',
  pt: { name: 'Comida e Bebida' },
  en: { name: 'Food & Drinks' },
  words: [
    // Comida
    {
      id: 'f1',
      pt: { word: 'Pizza', undercover: 'Lasanha', clues: ['Convívio', 'Conforto', 'Improviso', 'Tentação'] },
      en: { word: 'Pizza', undercover: 'Lasagna', clues: ['Socializing', 'Comfort', 'Improv', 'Temptation'] }
    },
    {
      id: 'f2',
      pt: { word: 'Bacalhau', undercover: 'Sardinha', clues: ['Saudade', 'Tradição', 'Paciência', 'Família'] },
      en: { word: 'Codfish', undercover: 'Sardine', clues: ['Nostalgia', 'Tradition', 'Patience', 'Family'] }
    },
    {
      id: 'f3',
      pt: { word: 'Francesinha', undercover: 'Tosta Mista', clues: ['Indulgência', 'Regional', 'Intensidade', 'Ousadia'] },
      en: { word: 'Francesinha', undercover: 'Toastie', clues: ['Indulgence', 'Regional', 'Intensity', 'Boldness'] }
    },
    {
      id: 'f4',
      pt: { word: 'Sushi', undercover: 'Sashimi', clues: ['Elegância', 'Delicadeza', 'Exotismo', 'Precisão'] },
      en: { word: 'Sushi', undercover: 'Sashimi', clues: ['Elegance', 'Delicacy', 'Exotic', 'Precision'] }
    },
    {
      id: 'f5',
      pt: { word: 'Chocolate', undercover: 'Gelado', clues: ['Tentação', 'Prazer', 'Culpa', 'Conforto'] },
      en: { word: 'Chocolate', undercover: 'Ice Cream', clues: ['Temptation', 'Pleasure', 'Guilt', 'Comfort'] }
    },
    {
      id: 'f6',
      pt: { word: 'Sopa', undercover: 'Caldo', clues: ['Aconchego', 'Cuidado', 'Simplicidade', 'Saúde'] },
      en: { word: 'Soup', undercover: 'Broth', clues: ['Warmth', 'Care', 'Simplicity', 'Health'] }
    },
    {
      id: 'f7',
      pt: { word: 'Pastel de Nata', undercover: 'Bola de Berlim', clues: ['Doçura', 'Turismo', 'Nostalgia', 'Tentação'] },
      en: { word: 'Custard Tart', undercover: 'Donut', clues: ['Sweetness', 'Tourism', 'Nostalgia', 'Temptation'] }
    },
    {
      id: 'f8',
      pt: { word: 'Hambúrguer', undercover: 'Cachorro-quente', clues: ['Praticidade', 'Rapidez', 'Indulgência', 'Conveniência'] },
      en: { word: 'Burger', undercover: 'Hotdog', clues: ['Practicality', 'Speed', 'Indulgence', 'Convenience'] }
    },
    {
      id: 'f9',
      pt: { word: 'Queijo', undercover: 'Manteiga', clues: ['Sofisticação', 'Maturação', 'Combinação', 'Tradição'] },
      en: { word: 'Cheese', undercover: 'Butter', clues: ['Sophistication', 'Aging', 'Pairing', 'Tradition'] }
    },
    {
      id: 'f10',
      pt: { word: 'Fruta', undercover: 'Legumes', clues: ['Frescura', 'Vitalidade', 'Natureza', 'Cor'] },
      en: { word: 'Fruit', undercover: 'Vegetables', clues: ['Freshness', 'Vitality', 'Nature', 'Color'] }
    },

    // Bebidas
    {
      id: 'f11',
      pt: { word: 'Café', undercover: 'Chá', clues: ['Ritual', 'Energia', 'Conversa', 'Vício'] },
      en: { word: 'Coffee', undercover: 'Tea', clues: ['Ritual', 'Energy', 'Conversation', 'Addiction'] }
    },
    {
      id: 'f12',
      pt: { word: 'Vinho', undercover: 'Champanhe', clues: ['Sofisticação', 'Paciência', 'Paixão', 'Celebração'] },
      en: { word: 'Wine', undercover: 'Champagne', clues: ['Sophistication', 'Patience', 'Passion', 'Celebration'] }
    },
    {
      id: 'f13',
      pt: { word: 'Água', undercover: 'Água das Pedras', clues: ['Pureza', 'Vida', 'Simplicidade', 'Necessidade'] },
      en: { word: 'Water', undercover: 'Sparkling Water', clues: ['Purity', 'Life', 'Simplicity', 'Necessity'] }
    },
    {
      id: 'f14',
      pt: { word: 'Cerveja', undercover: 'Sidra', clues: ['Descontração', 'Amizade', 'Verão', 'Convívio'] },
      en: { word: 'Beer', undercover: 'Cider', clues: ['Relaxation', 'Friendship', 'Summer', 'Socializing'] }
    },
    {
      id: 'f15',
      pt: { word: 'Sumo', undercover: 'Batido', clues: ['Naturalidade', 'Vitalidade', 'Cor', 'Energia'] },
      en: { word: 'Juice', undercover: 'Smoothie', clues: ['Natural', 'Vitality', 'Color', 'Energy'] }
    },
    {
      id: 'f16',
      pt: { word: 'Leite', undercover: 'Iogurte', clues: ['Infância', 'Nutrição', 'Pureza', 'Rotina'] },
      en: { word: 'Milk', undercover: 'Yogurt', clues: ['Childhood', 'Nutrition', 'Purity', 'Routine'] }
    },
    {
      id: 'f17',
      pt: { word: 'Chá', undercover: 'Infusão', clues: ['Calma', 'Ritual', 'Introspeção', 'Tradição'] },
      en: { word: 'Tea', undercover: 'Infusion', clues: ['Calm', 'Ritual', 'Introspection', 'Tradition'] }
    },
    {
      id: 'f18',
      pt: { word: 'Refrigerante', undercover: 'Sumo', clues: ['Nostalgia', 'Diversão', 'Excesso', 'Efervescência'] },
      en: { word: 'Soda', undercover: 'Juice', clues: ['Nostalgia', 'Fun', 'Excess', 'Effervescence'] }
    },
    {
      id: 'f19',
      pt: { word: 'Gelado', undercover: 'Mousse', clues: ['Prazer', 'Verão', 'Infância', 'Refresco'] },
      en: { word: 'Ice Cream', undercover: 'Mousse', clues: ['Pleasure', 'Summer', 'Childhood', 'Refreshment'] }
    },
    {
      id: 'f20',
      pt: { word: 'Pão', undercover: 'Broa', clues: ['Sustento', 'Manhã', 'Partilha', 'Simplicidade'] },
      en: { word: 'Bread', undercover: 'Cornbread', clues: ['Sustenance', 'Morning', 'Sharing', 'Simplicity'] }
    }
  ]
};
