import { Category } from '../../types/game';

export const professionsCategory: Category = {
  id: 'professions',
  color: '#FFA726', // Orange
  iconName: 'briefcase',
  pt: { name: 'Profissões' },
  en: { name: 'Professions' },
  words: [
    {
      id: 'p1',
      pt: { word: 'Médico', undercover: 'Enfermeiro', clues: ['Confiança', 'Vocação', 'Responsabilidade', 'Urgência'] },
      en: { word: 'Doctor', undercover: 'Nurse', clues: ['Trust', 'Vocation', 'Responsibility', 'Urgency'] }
    },
    {
      id: 'p2',
      pt: { word: 'Professor', undercover: 'Educador', clues: ['Paciência', 'Influência', 'Dedicação', 'Vocação'] },
      en: { word: 'Teacher', undercover: 'Tutor', clues: ['Patience', 'Influence', 'Dedication', 'Vocation'] }
    },
    {
      id: 'p3',
      pt: { word: 'Bombeiro', undercover: 'Polícia', clues: ['Coragem', 'Sacrifício', 'Heroísmo', 'Rapidez'] },
      en: { word: 'Firefighter', undercover: 'Police Officer', clues: ['Courage', 'Sacrifice', 'Heroism', 'Speed'] }
    },
    {
      id: 'p4',
      pt: { word: 'Polícia', undercover: 'Segurança', clues: ['Autoridade', 'Ordem', 'Justiça', 'Disciplina'] },
      en: { word: 'Police Officer', undercover: 'Security Guard', clues: ['Authority', 'Order', 'Justice', 'Discipline'] }
    },
    {
      id: 'p5',
      pt: { word: 'Cozinheiro', undercover: 'Pasteleiro', clues: ['Criatividade', 'Paixão', 'Precisão', 'Perfeição'] },
      en: { word: 'Chef', undercover: 'Baker', clues: ['Creativity', 'Passion', 'Precision', 'Perfection'] }
    },
    {
      id: 'p6',
      pt: { word: 'Advogado', undercover: 'Juiz', clues: ['Persuasão', 'Argumento', 'Estratégia', 'Justiça'] },
      en: { word: 'Lawyer', undercover: 'Judge', clues: ['Persuasion', 'Argument', 'Strategy', 'Justice'] }
    },
    {
      id: 'p7',
      pt: { word: 'Pescador', undercover: 'Marinheiro', clues: ['Paciência', 'Solidão', 'Sorte', 'Rotina'] },
      en: { word: 'Fisherman', undercover: 'Sailor', clues: ['Patience', 'Solitude', 'Luck', 'Routine'] }
    },
    {
      id: 'p8',
      pt: { word: 'Cabeleireiro', undercover: 'Barbeiro', clues: ['Transformação', 'Detalhe', 'Conversa', 'Confiança'] },
      en: { word: 'Hairdresser', undercover: 'Barber', clues: ['Transformation', 'Detail', 'Conversation', 'Trust'] }
    },
    {
      id: 'p9',
      pt: { word: 'Motorista', undercover: 'Taxista', clues: ['Paciência', 'Rotina', 'Responsabilidade', 'Solidão'] },
      en: { word: 'Driver', undercover: 'Taxi Driver', clues: ['Patience', 'Routine', 'Responsibility', 'Solitude'] }
    },
    {
      id: 'p10',
      pt: { word: 'Enfermeiro', undercover: 'Médico', clues: ['Cuidado', 'Vocação', 'Empatia', 'Sacrifício'] },
      en: { word: 'Nurse', undercover: 'Doctor', clues: ['Care', 'Vocation', 'Empathy', 'Sacrifice'] }
    },
    {
      id: 'p11',
      pt: { word: 'Astronauta', undercover: 'Piloto', clues: ['Isolamento', 'Coragem', 'Fronteira', 'Curiosidade'] },
      en: { word: 'Astronaut', undercover: 'Pilot', clues: ['Isolation', 'Courage', 'Frontier', 'Curiosity'] }
    },
    {
      id: 'p12',
      pt: { word: 'Arquiteto', undercover: 'Engenheiro', clues: ['Visão', 'Estrutura', 'Estética', 'Espaço'] },
      en: { word: 'Architect', undercover: 'Engineer', clues: ['Vision', 'Structure', 'Aesthetics', 'Space'] }
    }
  ]
};
