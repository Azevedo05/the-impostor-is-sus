import { Category } from '../../types/game';

export const everydayObjectsCategory: Category = {
  id: 'everyday_objects',
  color: '#FFD54F', // Yellow
  iconName: 'smartphone',
  pt: { name: 'Objetos do Dia a Dia' },
  en: { name: 'Everyday Objects' },
  words: [
    // Objetos
    {
      id: 'o1',
      pt: { word: 'Telemóvel', undercover: 'Tablet', clues: ['Dependência', 'Conexão', 'Distração', 'Vício'] },
      en: { word: 'Mobile Phone', undercover: 'Tablet', clues: ['Dependency', 'Connection', 'Distraction', 'Addiction'] }
    },
    {
      id: 'o2',
      pt: { word: 'Chave', undercover: 'Comando', clues: ['Confiança', 'Acesso', 'Segredo', 'Responsabilidade'] },
      en: { word: 'Key', undercover: 'Remote', clues: ['Trust', 'Access', 'Secret', 'Responsibility'] }
    },
    {
      id: 'o3',
      pt: { word: 'Óculos', undercover: 'Lentes', clues: ['Clareza', 'Perceção', 'Identidade', 'Fragilidade'] },
      en: { word: 'Glasses', undercover: 'Contacts', clues: ['Clarity', 'Perception', 'Identity', 'Fragility'] }
    },
    {
      id: 'o4',
      pt: { word: 'Guarda-chuva', undercover: 'Capa', clues: ['Previsão', 'Esquecimento', 'Imprevisto', 'Proteção'] },
      en: { word: 'Umbrella', undercover: 'Raincoat', clues: ['Forecast', 'Forgetfulness', 'Unforeseen', 'Protection'] }
    },
    {
      id: 'o5',
      pt: { word: 'Espelho', undercover: 'Retrato', clues: ['Reflexão', 'Vaidade', 'Verdade', 'Autoconhecimento'] },
      en: { word: 'Mirror', undercover: 'Portrait', clues: ['Reflection', 'Vanity', 'Truth', 'Self-knowledge'] }
    },
    {
      id: 'o6',
      pt: { word: 'Relógio', undercover: 'Cronómetro', clues: ['Pressa', 'Rotina', 'Ansiedade', 'Passagem'] },
      en: { word: 'Watch', undercover: 'Stopwatch', clues: ['Haste', 'Routine', 'Anxiety', 'Passing'] }
    },
    {
      id: 'o7',
      pt: { word: 'Mala', undercover: 'Mochila', clues: ['Aventura', 'Despedida', 'Peso', 'Preparação'] },
      en: { word: 'Suitcase', undercover: 'Backpack', clues: ['Adventure', 'Farewell', 'Weight', 'Preparation'] }
    },
    {
      id: 'o8',
      pt: { word: 'Escova de dentes', undercover: 'Pente', clues: ['Rotina', 'Disciplina', 'Cuidado', 'Higiene'] },
      en: { word: 'Toothbrush', undercover: 'Haircomb', clues: ['Routine', 'Discipline', 'Care', 'Hygiene'] }
    },

    // Roupa e Acessórios
    {
      id: 'o9',
      pt: { word: 'Sapatos', undercover: 'Sapatilhas', clues: ['Conforto', 'Identidade', 'Jornada', 'Estilo'] },
      en: { word: 'Shoes', undercover: 'Sneakers', clues: ['Comfort', 'Identity', 'Journey', 'Style'] }
    },
    {
      id: 'o10',
      pt: { word: 'Chapéu', undercover: 'Boné', clues: ['Identidade', 'Proteção', 'Personalidade', 'Elegância'] },
      en: { word: 'Hat', undercover: 'Cap', clues: ['Identity', 'Protection', 'Personality', 'Elegance'] }
    },
    {
      id: 'o11',
      pt: { word: 'Camisola', undercover: 'Casaco', clues: ['Aconchego', 'Memória', 'Conforto', 'Estação'] },
      en: { word: 'Sweater', undercover: 'Jacket', clues: ['Cozy', 'Memory', 'Comfort', 'Season'] }
    },
    {
      id: 'o12',
      pt: { word: 'Calças', undercover: 'Calções', clues: ['Praticidade', 'Rotina', 'Estilo', 'Versatilidade'] },
      en: { word: 'Trousers', undercover: 'Shorts', clues: ['Practicality', 'Routine', 'Style', 'Versatility'] }
    },
    {
      id: 'o13',
      pt: { word: 'Cachecol', undercover: 'Gola', clues: ['Aconchego', 'Carinho', 'Inverno', 'Proteção'] },
      en: { word: 'Scarf', undercover: 'Snood', clues: ['Warmth', 'Care', 'Winter', 'Protection'] }
    },
    {
      id: 'o14',
      pt: { word: 'Luvas', undercover: 'Meias', clues: ['Proteção', 'Cuidado', 'Trabalho', 'Delicadeza'] },
      en: { word: 'Gloves', undercover: 'Socks', clues: ['Protection', 'Care', 'Work', 'Delicacy'] }
    },
    {
      id: 'o15',
      pt: { word: 'Casaco', undercover: 'Impermeável', clues: ['Proteção', 'Conforto', 'Preparação', 'Camada'] },
      en: { word: 'Coat', undercover: 'Raincoat', clues: ['Protection', 'Comfort', 'Preparation', 'Layer'] }
    },
    {
      id: 'o16',
      pt: { word: 'Fato de banho', undercover: 'Biquíni', clues: ['Liberdade', 'Verão', 'Exposição', 'Diversão'] },
      en: { word: 'Swimsuit', undercover: 'Bikini', clues: ['Freedom', 'Summer', 'Exposure', 'Fun'] }
    },

    // Escola e Trabalho
    {
      id: 'o17',
      pt: { word: 'Caderno', undercover: 'Livro', clues: ['Memória', 'Organização', 'Criatividade', 'Rotina'] },
      en: { word: 'Notebook', undercover: 'Book', clues: ['Memory', 'Organization', 'Creativity', 'Routine'] }
    },
    {
      id: 'o18',
      pt: { word: 'Mochila', undercover: 'Saco', clues: ['Peso', 'Preparação', 'Rotina', 'Jornada'] },
      en: { word: 'Backpack', undercover: 'Tote Bag', clues: ['Weight', 'Preparation', 'Routine', 'Journey'] }
    },
    {
      id: 'o19',
      pt: { word: 'Computador', undercover: 'Tablet', clues: ['Dependência', 'Produtividade', 'Conexão', 'Rotina'] },
      en: { word: 'Computer', undercover: 'Tablet', clues: ['Dependency', 'Productivity', 'Connection', 'Routine'] }
    },
    {
      id: 'o20',
      pt: { word: 'Quadro', undercover: 'Ecrã', clues: ['Comunicação', 'Aprendizagem', 'Estrutura', 'Apresentação'] },
      en: { word: 'Blackboard', undercover: 'Screen', clues: ['Communication', 'Learning', 'Structure', 'Presentation'] }
    }
  ]
};
