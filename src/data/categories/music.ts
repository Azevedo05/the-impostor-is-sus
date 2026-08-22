import { Category } from '../../types/game';

export const musicCategory: Category = {
  id: 'music',
  color: '#EF5350', // Red
  iconName: 'music',
  pt: { name: 'Instrumentos Musicais' },
  en: { name: 'Musical Instruments' },
  words: [
    {
      id: 'mu1',
      pt: { word: 'Guitarra', undercover: 'Viola', clues: ['Rebeldia', 'Paixão', 'Expressão', 'Liberdade'] },
      en: { word: 'Guitar', undercover: 'Acoustic Guitar', clues: ['Rebellion', 'Passion', 'Expression', 'Freedom'] }
    },
    {
      id: 'mu2',
      pt: { word: 'Piano', undercover: 'Teclado', clues: ['Elegância', 'Disciplina', 'Emoção', 'Sofisticação'] },
      en: { word: 'Piano', undercover: 'Synthesizer', clues: ['Elegance', 'Discipline', 'Emotion', 'Sophistication'] }
    },
    {
      id: 'mu3',
      pt: { word: 'Bateria', undercover: 'Tambor', clues: ['Energia', 'Ritmo', 'Impulsividade', 'Força'] },
      en: { word: 'Drum Kit', undercover: 'Tambourine', clues: ['Energy', 'Rhythm', 'Impulsiveness', 'Strength'] }
    },
    {
      id: 'mu4',
      pt: { word: 'Violino', undercover: 'Violoncelo', clues: ['Melancolia', 'Elegância', 'Precisão', 'Sensibilidade'] },
      en: { word: 'Violin', undercover: 'Cello', clues: ['Melancholy', 'Elegance', 'Precision', 'Sensitivity'] }
    },
    {
      id: 'mu5',
      pt: { word: 'Flauta', undercover: 'Clarinete', clues: ['Simplicidade', 'Delicadeza', 'Infância', 'Leveza'] },
      en: { word: 'Flute', undercover: 'Clarinet', clues: ['Simplicity', 'Delicacy', 'Childhood', 'Lightness'] }
    },
    {
      id: 'mu6',
      pt: { word: 'Saxofone', undercover: 'Trompete', clues: ['Sedução', 'Improviso', 'Intensidade', 'Alma'] },
      en: { word: 'Saxophone', undercover: 'Trumpet', clues: ['Seduction', 'Improv', 'Intensity', 'Soul'] }
    },
    {
      id: 'mu7',
      pt: { word: 'Acordeão', undercover: 'Gaita de Foles', clues: ['Nostalgia', 'Tradição', 'Festa', 'Memória'] },
      en: { word: 'Accordion', undercover: 'Bagpipes', clues: ['Nostalgia', 'Tradition', 'Festivity', 'Memory'] }
    },
    {
      id: 'mu8',
      pt: { word: 'Microfone', undercover: 'Altifalante', clues: ['Coragem', 'Projeção', 'Verdade', 'Destaque'] },
      en: { word: 'Microphone', undercover: 'Speaker', clues: ['Courage', 'Projection', 'Truth', 'Spotlight'] }
    },
    {
      id: 'mu9',
      pt: { word: 'Harpa', undercover: 'Lira', clues: ['Serenidade', 'Mito', 'Delicadeza', 'Harmonia'] },
      en: { word: 'Harp', undercover: 'Lyre', clues: ['Serenity', 'Myth', 'Delicacy', 'Harmony'] }
    },
    {
      id: 'mu10',
      pt: { word: 'Contrabaixo', undercover: 'Baixo', clues: ['Fundação', 'Pulsar', 'Discrição', 'Profundidade'] },
      en: { word: 'Double Bass', undercover: 'Bass Guitar', clues: ['Foundation', 'Pulse', 'Discretion', 'Depth'] }
    }
  ]
};
