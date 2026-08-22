import { Category } from '../../types/game';

export const mythsCategory: Category = {
  id: 'myths',
  color: '#FFA726', // Orange
  iconName: 'dragon',
  pt: { name: 'Mitos e Lendas' },
  en: { name: 'Myths & Legends' },
  words: [
    { id: 'm1', pt: { word: 'Dragão', undercover: 'Dinossauro', clue: 'Respiração e Terror' }, en: { word: 'Dragon', undercover: 'Dinosaur', clue: 'Breath & Dread' } },
    { id: 'm2', pt: { word: 'Vampiro', undercover: 'Morcego', clue: 'Sombra e Fome' }, en: { word: 'Vampire', undercover: 'Bat', clue: 'Shadows & Thirst' } },
    { id: 'm3', pt: { word: 'Unicórnio', undercover: 'Pégaso', clue: 'Pureza Intocável' }, en: { word: 'Unicorn', undercover: 'Pegasus', clue: 'Untouchable Grace' } },
    { id: 'm4', pt: { word: 'Sereia', undercover: 'Golfinho', clue: 'Fascínio Perigoso' }, en: { word: 'Mermaid', undercover: 'Siren', clue: 'Dangerous Allure' } },
    { id: 'm5', pt: { word: 'Lobisomem', undercover: 'Lobo', clue: 'Perda de Controlo' }, en: { word: 'Werewolf', undercover: 'Wolf', clue: 'Feral Urge' } },
    { id: 'm6', pt: { word: 'Fantasma', undercover: 'Assombração', clue: 'Passado Inquieto' }, en: { word: 'Ghost', undercover: 'Spirit', clue: 'Restless Echo' } },
    { id: 'm7', pt: { word: 'Fénix', undercover: 'Águia', clue: 'Cinzas e Retorno' }, en: { word: 'Phoenix', undercover: 'Eagle', clue: 'Ashes & Return' } },
    { id: 'm8', pt: { word: 'Múmia', undercover: 'Zombi', clue: 'Sono Interrompido' }, en: { word: 'Mummy', undercover: 'Zombie', clue: 'Disturbed Sleep' } },
    { id: 'm9', pt: { word: 'Centauro', undercover: 'Minotauro', clue: 'Dualidade e Fúria' }, en: { word: 'Centaur', undercover: 'Minotaur', clue: 'Primal Duality' } },
    { id: 'm10', pt: { word: 'Kraken', undercover: 'Leviatã', clue: 'Segredos do Abismo' }, en: { word: 'Kraken', undercover: 'Leviathan', clue: 'Abyssal Terror' } },
    { id: 'm11', pt: { word: 'Pé Grande', undercover: 'Yeti', clue: 'Vulto na Floresta' }, en: { word: 'Bigfoot', undercover: 'Yeti', clue: 'Elusive Shadow' } },
    { id: 'm12', pt: { word: 'Génio da Lâmpada', undercover: 'Fada Madrinha', clue: 'Preço dos Desejos' }, en: { word: 'Genie', undercover: 'Fairy Godmother', clue: 'Cost of Wishes' } }
  ]
};
