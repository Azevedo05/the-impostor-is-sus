import { Category } from '../types/game';

export const CATEGORIES_DATA: Category[] = [
  {
    id: 'animals',
    color: '#FFD54F', // Warm yellow
    iconName: 'paw',
    pt: { name: 'Animais' },
    en: { name: 'Animals' },
    words: [
      { id: 'a1', pt: { word: 'Golfinho', undercover: 'Tubarão', clue: 'Inteligência' }, en: { word: 'Dolphin', undercover: 'Shark', clue: 'Intelligence' } },
      { id: 'a2', pt: { word: 'Leão', undercover: 'Tigre', clue: 'Sesta' }, en: { word: 'Lion', undercover: 'Tiger', clue: 'Nap' } },
      { id: 'a3', pt: { word: 'Pinguim', undercover: 'Gaivota', clue: 'Frio' }, en: { word: 'Penguin', undercover: 'Seagull', clue: 'Cold' } },
      { id: 'a4', pt: { word: 'Elefante', undercover: 'Mamute', clue: 'Memória' }, en: { word: 'Elephant', undercover: 'Mammoth', clue: 'Memory' } },
      { id: 'a5', pt: { word: 'Mosquito', undercover: 'Melga', clue: 'Verão' }, en: { word: 'Mosquito', undercover: 'Gnat', clue: 'Summer' } },
      { id: 'a6', pt: { word: 'Cão', undercover: 'Lobo', clue: 'Fidelidade' }, en: { word: 'Dog', undercover: 'Wolf', clue: 'Loyalty' } },
      { id: 'a7', pt: { word: 'Gato', undercover: 'Lince', clue: 'Curiosidade' }, en: { word: 'Cat', undercover: 'Lynx', clue: 'Curiosity' } },
      { id: 'a8', pt: { word: 'Cavalo', undercover: 'Zebra', clue: 'Prado' }, en: { word: 'Horse', undercover: 'Zebra', clue: 'Meadow' } },
      { id: 'a9', pt: { word: 'Girafa', undercover: 'Avestruz', clue: 'Altura' }, en: { word: 'Giraffe', undercover: 'Ostrich', clue: 'Height' } },
      { id: 'a10', pt: { word: 'Urso Polar', undercover: 'Panda', clue: 'Isolamento' }, en: { word: 'Polar Bear', undercover: 'Panda', clue: 'Isolation' } },
      { id: 'a11', pt: { word: 'Canguru', undercover: 'Coelho', clue: 'Impulso' }, en: { word: 'Kangaroo', undercover: 'Rabbit', clue: 'Momentum' } },
      { id: 'a12', pt: { word: 'Polvo', undercover: 'Lula', clue: 'Flexibilidade' }, en: { word: 'Octopus', undercover: 'Squid', clue: 'Flexibility' } },
      { id: 'a13', pt: { word: 'Águia', undercover: 'Falcão', clue: 'Pico' }, en: { word: 'Eagle', undercover: 'Falcon', clue: 'Peak' } },
      { id: 'a14', pt: { word: 'Tartaruga', undercover: 'Caracol', clue: 'Paciência' }, en: { word: 'Turtle', undercover: 'Snail', clue: 'Patience' } },
      { id: 'a15', pt: { word: 'Macaco', undercover: 'Chimpanzé', clue: 'Agilidade' }, en: { word: 'Monkey', undercover: 'Chimpanzee', clue: 'Agility' } },
      { id: 'a16', pt: { word: 'Crocodilo', undercover: 'Lagarto', clue: 'Espreita' }, en: { word: 'Crocodile', undercover: 'Lizard', clue: 'Ambush' } },
      { id: 'a17', pt: { word: 'Baleia', undercover: 'Golfinho', clue: 'Profundeza' }, en: { word: 'Whale', undercover: 'Dolphin', clue: 'Depth' } },
      { id: 'a18', pt: { word: 'Papagaio', undercover: 'Arara', clue: 'Repetição' }, en: { word: 'Parrot', undercover: 'Macaw', clue: 'Repetition' } },
      { id: 'a19', pt: { word: 'Cobra', undercover: 'Víbora', clue: 'Silêncio' }, en: { word: 'Snake', undercover: 'Viper', clue: 'Silence' } },
      { id: 'a20', pt: { word: 'Abelha', undercover: 'Vespa', clue: 'Organização' }, en: { word: 'Bee', undercover: 'Wasp', clue: 'Colony' } }
    ]
  },
  {
    id: 'food',
    color: '#4DD0E1', // Teal
    iconName: 'fast-food',
    pt: { name: 'Comida e Bebida' },
    en: { name: 'Food & Drinks' },
    words: [
      { id: 'f1', pt: { word: 'Hambúrguer', undercover: 'Cachorro-quente', clue: 'Camadas' }, en: { word: 'Burger', undercover: 'Hotdog', clue: 'Layers' } },
      { id: 'f2', pt: { word: 'Pizza', undercover: 'Lasanha', clue: 'Círculo' }, en: { word: 'Pizza', undercover: 'Lasagna', clue: 'Circle' } },
      { id: 'f3', pt: { word: 'Sushi', undercover: 'Sashimi', clue: 'Pauzinhos' }, en: { word: 'Sushi', undercover: 'Sashimi', clue: 'Chopsticks' } },
      { id: 'f4', pt: { word: 'Pastel de Nata', undercover: 'Bola de Berlim', clue: 'Fornada' }, en: { word: 'Custard Tart', undercover: 'Donut', clue: 'Bakery' } },
      { id: 'f5', pt: { word: 'Francesinha', undercover: 'Tosta Mista', clue: 'Prato Cheio' }, en: { word: 'Francesinha', undercover: 'Toastie', clue: 'Heavy Meal' } },
      { id: 'f6', pt: { word: 'Morango', undercover: 'Framboesa', clue: 'Pequeno' }, en: { word: 'Strawberry', undercover: 'Raspberry', clue: 'Small' } },
      { id: 'f7', pt: { word: 'Chocolate', undercover: 'Nutella', clue: 'Tentação' }, en: { word: 'Chocolate', undercover: 'Nutella', clue: 'Craving' } },
      { id: 'f8', pt: { word: 'Café', undercover: 'Chá Preto', clue: 'Pausa' }, en: { word: 'Coffee', undercover: 'Black Tea', clue: 'Break' } },
      { id: 'f9', pt: { word: 'Cerveja', undercover: 'Sidra', clue: 'Encontro' }, en: { word: 'Beer', undercover: 'Cider', clue: 'Gathering' } },
      { id: 'f10', pt: { word: 'Gelado', undercover: 'Iogurte', clue: 'Temperatura' }, en: { word: 'Ice Cream', undercover: 'Frozen Yogurt', clue: 'Temperature' } },
      { id: 'f11', pt: { word: 'Alho', undercover: 'Cebola', clue: 'Intensidade' }, en: { word: 'Garlic', undercover: 'Onion', clue: 'Pungency' } },
      { id: 'f12', pt: { word: 'Tacos', undercover: 'Burrito', clue: 'Mãos' }, en: { word: 'Tacos', undercover: 'Burrito', clue: 'Hands' } },
      { id: 'f13', pt: { word: 'Vinho Tinto', undercover: 'Sumo de Uva', clue: 'Cálice' }, en: { word: 'Red Wine', undercover: 'Grape Juice', clue: 'Goblet' } },
      { id: 'f14', pt: { word: 'Bacalhau', undercover: 'Salmão', clue: 'Tradição' }, en: { word: 'Codfish', undercover: 'Salmon', clue: 'Heritage' } },
      { id: 'f15', pt: { word: 'Batatas Fritas', undercover: 'Nachos', clue: 'Crocante' }, en: { word: 'Chips', undercover: 'Nachos', clue: 'Crunchy' } },
      { id: 'f16', pt: { word: 'Caldo Verde', undercover: 'Sopa da Pedra', clue: 'Noite' }, en: { word: 'Caldo Verde', undercover: 'Stone Soup', clue: 'Evening' } },
      { id: 'f17', pt: { word: 'Queijo da Serra', undercover: 'Manteiga', clue: 'Cura' }, en: { word: 'Mountain Cheese', undercover: 'Butter', clue: 'Aging' } },
      { id: 'f18', pt: { word: 'Sumo de Laranja', undercover: 'Limonada', clue: 'Manhã' }, en: { word: 'Orange Juice', undercover: 'Lemonade', clue: 'Morning' } }
    ]
  },
  {
    id: 'locations',
    color: '#EF5350', // Red/Coral
    iconName: 'map-pin',
    pt: { name: 'Locais' },
    en: { name: 'Locations' },
    words: [
      { id: 'l1', pt: { word: 'Supermercado', undercover: 'Centro Comercial', clue: 'Escolhas' }, en: { word: 'Supermarket', undercover: 'Shopping Mall', clue: 'Choices' } },
      { id: 'l2', pt: { word: 'Praia', undercover: 'Piscina', clue: 'Horizonte' }, en: { word: 'Beach', undercover: 'Swimming Pool', clue: 'Horizon' } },
      { id: 'l3', pt: { word: 'Hospital', undercover: 'Centro de Saúde', clue: 'Urgência' }, en: { word: 'Hospital', undercover: 'Clinic', clue: 'Urgency' } },
      { id: 'l4', pt: { word: 'Biblioteca', undercover: 'Livraria', clue: 'Concentração' }, en: { word: 'Library', undercover: 'Bookshop', clue: 'Focus' } },
      { id: 'l5', pt: { word: 'Cemitério', undercover: 'Igreja', clue: 'Memória' }, en: { word: 'Graveyard', undercover: 'Church', clue: 'Memory' } },
      { id: 'l6', pt: { word: 'Aeroporto', undercover: 'Estação de Comboios', clue: 'Horários' }, en: { word: 'Airport', undercover: 'Train Station', clue: 'Schedules' } },
      { id: 'l7', pt: { word: 'Discoteca', undercover: 'Bar', clue: 'Batida' }, en: { word: 'Nightclub', undercover: 'Pub', clue: 'Beat' } },
      { id: 'l8', pt: { word: 'Cinema', undercover: 'Teatro', clue: 'Projeção' }, en: { word: 'Cinema', undercover: 'Theatre', clue: 'Screening' } },
      { id: 'l9', pt: { word: 'Ginásio', undercover: 'Pavilhão Desportivo', clue: 'Repetições' }, en: { word: 'Gym', undercover: 'Sports Hall', clue: 'Reps' } },
      { id: 'l10', pt: { word: 'Prisão', undercover: 'Esquadra', clue: 'Rotina' }, en: { word: 'Prison', undercover: 'Police Station', clue: 'Routine' } },
      { id: 'l11', pt: { word: 'Castelo', undercover: 'Palácio', clue: 'Pedra' }, en: { word: 'Castle', undercover: 'Palace', clue: 'Stone' } },
      { id: 'l12', pt: { word: 'Estádio de Futebol', undercover: 'Campo de Jogos', clue: 'Multidão' }, en: { word: 'Football Stadium', undercover: 'Sports Pitch', clue: 'Crowd' } },
      { id: 'l13', pt: { word: 'Farmácia', undercover: 'Laboratório', clue: 'Caixas' }, en: { word: 'Pharmacy', undercover: 'Lab', clue: 'Boxes' } }
    ]
  },
  {
    id: 'professions',
    color: '#FFA726', // Orange
    iconName: 'briefcase',
    pt: { name: 'Profissões' },
    en: { name: 'Professions' },
    words: [
      { id: 'p1', pt: { word: 'Canalizador', undercover: 'Eletricista', clue: 'Subterrâneo' }, en: { word: 'Plumber', undercover: 'Electrician', clue: 'Underneath' } },
      { id: 'p2', pt: { word: 'Professor', undercover: 'Educador', clue: 'Quadro' }, en: { word: 'Teacher', undercover: 'Tutor', clue: 'Board' } },
      { id: 'p3', pt: { word: 'Talhante', undercover: 'Peixeiro', clue: 'Peso' }, en: { word: 'Butcher', undercover: 'Fishmonger', clue: 'Weight' } },
      { id: 'p4', pt: { word: 'Astronauta', undercover: 'Piloto', clue: 'Órbita' }, en: { word: 'Astronaut', undercover: 'Pilot', clue: 'Orbit' } },
      { id: 'p5', pt: { word: 'Bombeiro', undercover: 'Polícia', clue: 'Prontidão' }, en: { word: 'Firefighter', undercover: 'Police Officer', clue: 'Readiness' } },
      { id: 'p6', pt: { word: 'Médico', undercover: 'Enfermeiro', clue: 'Diagnóstico' }, en: { word: 'Doctor', undercover: 'Nurse', clue: 'Diagnosis' } },
      { id: 'p7', pt: { word: 'Juiz', undercover: 'Advogado', clue: 'Decisão' }, en: { word: 'Judge', undercover: 'Lawyer', clue: 'Ruling' } },
      { id: 'p8', pt: { word: 'Cozinheiro', undercover: 'Pasteleiro', clue: 'Degustação' }, en: { word: 'Chef', undercover: 'Baker', clue: 'Tasting' } },
      { id: 'p9', pt: { word: 'Arquiteto', undercover: 'Engenheiro', clue: 'Planta' }, en: { word: 'Architect', undercover: 'Engineer', clue: 'Blueprint' } },
      { id: 'p10', pt: { word: 'Polícia', undercover: 'Segurança', clue: 'Patrulha' }, en: { word: 'Police Officer', undercover: 'Security Guard', clue: 'Patrol' } },
      { id: 'p11', pt: { word: 'Mecânico', undercover: 'Chapeiro', clue: 'Peças' }, en: { word: 'Mechanic', undercover: 'Panel Beater', clue: 'Parts' } },
      { id: 'p12', pt: { word: 'Dentista', undercover: 'Higienista', clue: 'Precisão' }, en: { word: 'Dentist', undercover: 'Hygienist', clue: 'Precision' } }
    ]
  },
  {
    id: 'transportation',
    color: '#4DD0E1', // Teal
    iconName: 'car',
    pt: { name: 'Transportes' },
    en: { name: 'Transportation' },
    words: [
      { id: 't1', pt: { word: 'Avião', undercover: 'Helicóptero', clue: 'Altitude' }, en: { word: 'Airplane', undercover: 'Helicopter', clue: 'Altitude' } },
      { id: 't2', pt: { word: 'Submarino', undercover: 'Navio', clue: 'Pressão' }, en: { word: 'Submarine', undercover: 'Cruise Ship', clue: 'Pressure' } },
      { id: 't3', pt: { word: 'Comboio', undercover: 'Metro', clue: 'Linha' }, en: { word: 'Train', undercover: 'Subway', clue: 'Track' } },
      { id: 't4', pt: { word: 'Bicicleta', undercover: 'Trotineta', clue: 'Equilíbrio' }, en: { word: 'Bicycle', undercover: 'Scooter', clue: 'Balance' } },
      { id: 't5', pt: { word: 'Autocarro', undercover: 'Elétrico', clue: 'Rota' }, en: { word: 'Bus', undercover: 'Tram', clue: 'Route' } },
      { id: 't6', pt: { word: 'Foguetão', undercover: 'Satélite', clue: 'Propulsão' }, en: { word: 'Rocket', undercover: 'Spaceship', clue: 'Propulsion' } },
      { id: 't7', pt: { word: 'Mota', undercover: 'Triciclo', clue: 'Curva' }, en: { word: 'Motorbike', undercover: 'Trike', clue: 'Lean' } },
      { id: 't8', pt: { word: 'Elétrico', undercover: 'Metro', clue: 'Trilhos' }, en: { word: 'Tram', undercover: 'Subway', clue: 'Rails' } },
      { id: 't9', pt: { word: 'Barco à Vela', undercover: 'Iate', clue: 'Vento' }, en: { word: 'Sailboat', undercover: 'Yacht', clue: 'Wind' } },
      { id: 't10', pt: { word: 'Helicóptero', undercover: 'Drone', clue: 'Rotação' }, en: { word: 'Helicopter', undercover: 'Drone', clue: 'Rotation' } }
    ]
  },
  {
    id: 'sports',
    color: '#FFD54F', // Yellow
    iconName: 'football',
    pt: { name: 'Desportos' },
    en: { name: 'Sports' },
    words: [
      { id: 's1', pt: { word: 'Futebol', undercover: 'Futsal', clue: 'Tática' }, en: { word: 'Football', undercover: 'Futsal', clue: 'Tactics' } },
      { id: 's2', pt: { word: 'Ténis', undercover: 'Padel', clue: 'Rede' }, en: { word: 'Tennis', undercover: 'Padel', clue: 'Net' } },
      { id: 's3', pt: { word: 'Surf', undercover: 'Bodyboard', clue: 'Espera' }, en: { word: 'Surfing', undercover: 'Bodyboarding', clue: 'Wait' } },
      { id: 's4', pt: { word: 'Xadrez', undercover: 'Damas', clue: 'Estratégia' }, en: { word: 'Chess', undercover: 'Checkers', clue: 'Strategy' } },
      { id: 's5', pt: { word: 'Basquetebol', undercover: 'Voleibol', clue: 'Tabela' }, en: { word: 'Basketball', undercover: 'Volleyball', clue: 'Backboard' } },
      { id: 's6', pt: { word: 'Natação', undercover: 'Polo Aquático', clue: 'Fôlego' }, en: { word: 'Swimming', undercover: 'Water Polo', clue: 'Breath' } },
      { id: 's7', pt: { word: 'Andebol', undercover: 'Basquetebol', clue: 'Salto' }, en: { word: 'Handball', undercover: 'Basketball', clue: 'Jump' } },
      { id: 's8', pt: { word: 'Boxe', undercover: 'Karaté', clue: 'Guarda' }, en: { word: 'Boxing', undercover: 'Karate', clue: 'Guard' } },
      { id: 's9', pt: { word: 'Ciclismo', undercover: 'BTT', clue: 'Pelotão' }, en: { word: 'Cycling', undercover: 'Mountain Biking', clue: 'Peloton' } },
      { id: 's10', pt: { word: 'Râguebi', undercover: 'Futebol Americano', clue: 'Avanço' }, en: { word: 'Rugby', undercover: 'American Football', clue: 'Advance' } }
    ]
  },
  {
    id: 'myths',
    color: '#FFA726', // Orange
    iconName: 'dragon',
    pt: { name: 'Mitos e Lendas' },
    en: { name: 'Myths & Legends' },
    words: [
      { id: 'm1', pt: { word: 'Dragão', undercover: 'Dinossauro', clue: 'Guardião' }, en: { word: 'Dragon', undercover: 'Dinosaur', clue: 'Guardian' } },
      { id: 'm2', pt: { word: 'Vampiro', undercover: 'Morcego', clue: 'Noite' }, en: { word: 'Vampire', undercover: 'Bat', clue: 'Night' } },
      { id: 'm3', pt: { word: 'Unicórnio', undercover: 'Pégaso', clue: 'Pureza' }, en: { word: 'Unicorn', undercover: 'Pegasus', clue: 'Purity' } },
      { id: 'm4', pt: { word: 'Sereia', undercover: 'Golfinho', clue: 'Atração' }, en: { word: 'Mermaid', undercover: 'Siren', clue: 'Attraction' } },
      { id: 'm5', pt: { word: 'Lobisomem', undercover: 'Lobo', clue: 'Lua' }, en: { word: 'Werewolf', undercover: 'Wolf', clue: 'Moon' } },
      { id: 'm6', pt: { word: 'Múmia', undercover: 'Zombi', clue: 'Tempo' }, en: { word: 'Mummy', undercover: 'Zombie', clue: 'Time' } },
      { id: 'm7', pt: { word: 'Fantasma', undercover: 'Assombração', clue: 'Passado' }, en: { word: 'Ghost', undercover: 'Spirit', clue: 'Past' } },
      { id: 'm8', pt: { word: 'Fénix', undercover: 'Águia', clue: 'Cinzas' }, en: { word: 'Phoenix', undercover: 'Eagle', clue: 'Ashes' } }
    ]
  },
  {
    id: 'pop_culture',
    color: '#EF5350', // Red
    iconName: 'film',
    pt: { name: 'Filmes e Séries' },
    en: { name: 'Movies & Series' },
    words: [
      { id: 'pc1', pt: { word: 'Star Wars', undercover: 'Star Trek', clue: 'Força' }, en: { word: 'Star Wars', undercover: 'Star Trek', clue: 'Force' } },
      { id: 'pc2', pt: { word: 'Harry Potter', undercover: 'Senhor dos Anéis', clue: 'Feitiço' }, en: { word: 'Harry Potter', undercover: 'Lord of the Rings', clue: 'Spell' } },
      { id: 'pc3', pt: { word: 'Marvel', undercover: 'DC Comics', clue: 'Equipa' }, en: { word: 'Marvel', undercover: 'DC Comics', clue: 'Team' } },
      { id: 'pc4', pt: { word: 'Titanic', undercover: 'Piratas das Caraíbas', clue: 'Destino' }, en: { word: 'Titanic', undercover: 'Pirates of the Caribbean', clue: 'Fate' } },
      { id: 'pc5', pt: { word: 'Shrek', undercover: 'Monstros e Companhia', clue: 'Pântano' }, en: { word: 'Shrek', undercover: 'Monsters Inc', clue: 'Swamp' } },
      { id: 'pc6', pt: { word: 'Batman', undercover: 'Homem-Aranha', clue: 'Sombra' }, en: { word: 'Batman', undercover: 'Spider-Man', clue: 'Shadow' } },
      { id: 'pc7', pt: { word: 'Stranger Things', undercover: 'Wednesday', clue: 'Dimensão' }, en: { word: 'Stranger Things', undercover: 'Wednesday', clue: 'Dimension' } },
      { id: 'pc8', pt: { word: 'O Rei Leão', undercover: 'Madagáscar', clue: 'Herança' }, en: { word: 'The Lion King', undercover: 'Madagascar', clue: 'Legacy' } }
    ]
  },
  {
    id: 'everyday_objects',
    color: '#FFD54F', // Yellow
    iconName: 'smartphone',
    pt: { name: 'Objetos do Dia a Dia' },
    en: { name: 'Everyday Objects' },
    words: [
      { id: 'o1', pt: { word: 'Telemóvel', undercover: 'Tablet', clue: 'Toque' }, en: { word: 'Mobile Phone', undercover: 'Tablet', clue: 'Touch' } },
      { id: 'o2', pt: { word: 'Guarda-chuva', undercover: 'Capa de Chuva', clue: 'Proteção' }, en: { word: 'Umbrella', undercover: 'Raincoat', clue: 'Shield' } },
      { id: 'o3', pt: { word: 'Chaves de Casa', undercover: 'Comando', clue: 'Acesso' }, en: { word: 'House Keys', undercover: 'Fob', clue: 'Access' } },
      { id: 'o4', pt: { word: 'Óculos de Sol', undercover: 'Chapéu', clue: 'Luminosidade' }, en: { word: 'Sunglasses', undercover: 'Sunhat', clue: 'Brightness' } },
      { id: 'o5', pt: { word: 'Relógio de Pulso', undercover: 'Cronómetro', clue: 'Ponteiros' }, en: { word: 'Wristwatch', undercover: 'Stopwatch', clue: 'Hands' } },
      { id: 'o6', pt: { word: 'Auscultadores', undercover: 'Altifalante', clue: 'Isolamento' }, en: { word: 'Headphones', undercover: 'Speaker', clue: 'Isolation' } },
      { id: 'o7', pt: { word: 'Garrafa de Água', undercover: 'Termo', clue: 'Tampa' }, en: { word: 'Water Bottle', undercover: 'Flask', clue: 'Cap' } },
      { id: 'o8', pt: { word: 'Escova de Dentes', undercover: 'Pente', clue: 'Cerdas' }, en: { word: 'Toothbrush', undercover: 'Haircomb', clue: 'Bristles' } },
      { id: 'o9', pt: { word: 'Carteira', undercover: 'Mochila', clue: 'Bolso' }, en: { word: 'Wallet', undercover: 'Purse', clue: 'Pocket' } },
      { id: 'o10', pt: { word: 'Tesoura', undercover: 'X-Acto', clue: 'Corte' }, en: { word: 'Scissors', undercover: 'Utility Knife', clue: 'Cut' } }
    ]
  },
  {
    id: 'nature',
    color: '#4DD0E1', // Teal
    iconName: 'sun',
    pt: { name: 'Natureza e Clima' },
    en: { name: 'Nature & Weather' },
    words: [
      { id: 'n1', pt: { word: 'Vulcão', undercover: 'Montanha', clue: 'Cratera' }, en: { word: 'Volcano', undercover: 'Mountain', clue: 'Crater' } },
      { id: 'n2', pt: { word: 'Arco-íris', undercover: 'Aurora Boreal', clue: 'Ótica' }, en: { word: 'Rainbow', undercover: 'Northern Lights', clue: 'Optics' } },
      { id: 'n3', pt: { word: 'Trovoada', undercover: 'Chuva Forte', clue: 'Clarão' }, en: { word: 'Thunderstorm', undercover: 'Heavy Rain', clue: 'Flash' } },
      { id: 'n4', pt: { word: 'Deserto', undercover: 'Praia', clue: 'Aridez' }, en: { word: 'Desert', undercover: 'Beach', clue: 'Aridity' } },
      { id: 'n5', pt: { word: 'Cascata', undercover: 'Rio', clue: 'Fluxo' }, en: { word: 'Waterfall', undercover: 'River', clue: 'Flow' } },
      { id: 'n6', pt: { word: 'Neve', undercover: 'Granizo', clue: 'Cristal' }, en: { word: 'Snow', undercover: 'Hail', clue: 'Crystal' } },
      { id: 'n7', pt: { word: 'Terramoto', undercover: 'Tsunami', clue: 'Vibração' }, en: { word: 'Earthquake', undercover: 'Tsunami', clue: 'Vibration' } },
      { id: 'n8', pt: { word: 'Floresta', undercover: 'Jardim', clue: 'Densa' }, en: { word: 'Forest', undercover: 'Garden', clue: 'Dense' } }
    ]
  },
  {
    id: 'technology',
    color: '#FFA726', // Orange
    iconName: 'gamepad-2',
    pt: { name: 'Tecnologia e Jogos' },
    en: { name: 'Tech & Gaming' },
    words: [
      { id: 'tc1', pt: { word: 'Consola de Jogos', undercover: 'Computador', clue: 'Sala' }, en: { word: 'Gaming Console', undercover: 'Computer', clue: 'Living Room' } },
      { id: 'tc2', pt: { word: 'Computador Portátil', undercover: 'Tablet', clue: 'Ecrã' }, en: { word: 'Laptop', undercover: 'Tablet', clue: 'Display' } },
      { id: 'tc3', pt: { word: 'Inteligência Artificial', undercover: 'Robô', clue: 'Padrões' }, en: { word: 'Artificial Intelligence', undercover: 'Robot', clue: 'Patterns' } },
      { id: 'tc4', pt: { word: 'Realidade Virtual', undercover: 'Óculos 3D', clue: 'Imersão' }, en: { word: 'Virtual Reality', undercover: '3D Glasses', clue: 'Immersion' } },
      { id: 'tc5', pt: { word: 'Drone', undercover: 'Helicóptero', clue: 'Controlo' }, en: { word: 'Drone', undercover: 'Helicopter', clue: 'Control' } },
      { id: 'tc6', pt: { word: 'Minecraft', undercover: 'Roblox', clue: 'Blocos' }, en: { word: 'Minecraft', undercover: 'Roblox', clue: 'Blocks' } },
      { id: 'tc7', pt: { word: 'Internet', undercover: 'Wi-Fi', clue: 'Rede' }, en: { word: 'Internet', undercover: 'Wi-Fi', clue: 'Network' } }
    ]
  },
  {
    id: 'music',
    color: '#EF5350', // Red
    iconName: 'music',
    pt: { name: 'Música e Instrumentos' },
    en: { name: 'Music & Instruments' },
    words: [
      { id: 'mu1', pt: { word: 'Guitarra Portuguesa', undercover: 'Viola', clue: 'Cordas' }, en: { word: 'Portuguese Guitar', undercover: 'Acoustic Guitar', clue: 'Strings' } },
      { id: 'mu2', pt: { word: 'Piano', undercover: 'Teclado', clue: 'Teclas' }, en: { word: 'Piano', undercover: 'Synthesizer', clue: 'Keys' } },
      { id: 'mu3', pt: { word: 'Bateria', undercover: 'Tambor', clue: 'Ritmo' }, en: { word: 'Drum Kit', undercover: 'Tambourine', clue: 'Rhythm' } },
      { id: 'mu4', pt: { word: 'Violino', undercover: 'Violoncelo', clue: 'Arco' }, en: { word: 'Violin', undercover: 'Cello', clue: 'Bow' } },
      { id: 'mu5', pt: { word: 'Microfone', undercover: 'Megafone', clue: 'Palco' }, en: { word: 'Microphone', undercover: 'Megaphone', clue: 'Stage' } },
      { id: 'mu6', pt: { word: 'Flauta', undercover: 'Saxofone', clue: 'Sopro' }, en: { word: 'Flute', undercover: 'Saxophone', clue: 'Wind' } },
      { id: 'mu7', pt: { word: 'Acordeão', undercover: 'Gaita de Foles', clue: 'Fole' }, en: { word: 'Accordion', undercover: 'Bagpipes', clue: 'Bellows' } }
    ]
  }
];
