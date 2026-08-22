import { Category } from '../../types/game';

export const celebritiesCategory: Category = {
  id: 'celebrities',
  color: '#FFD166', // Bright Yellow Star
  iconName: 'star',
  pt: { name: 'Famosos e Celebridades' },
  en: { name: 'Celebrities & Stars' },
  words: [
    // Futebol & Desporto
    { id: 'cel1', pt: { word: 'Cristiano Ronaldo', undercover: 'Lionel Messi', clue: 'Disciplina e Glória' }, en: { word: 'Cristiano Ronaldo', undercover: 'Lionel Messi', clue: 'Discipline & Glory' } },
    { id: 'cel2', pt: { word: 'Kylian Mbappé', undercover: 'Erling Haaland', clue: 'Força e Juventude' }, en: { word: 'Kylian Mbappé', undercover: 'Erling Haaland', clue: 'Youthful Drive' } },
    { id: 'cel3', pt: { word: 'Neymar Jr', undercover: 'Vinícius Jr', clue: 'Ritmo e Ousadia' }, en: { word: 'Neymar Jr', undercover: 'Vinícius Jr', clue: 'Daring Moves' } },
    { id: 'cel4', pt: { word: 'José Mourinho', undercover: 'Pep Guardiola', clue: 'Discurso e Autoridade' }, en: { word: 'José Mourinho', undercover: 'Pep Guardiola', clue: 'Authority & Tactics' } },
    { id: 'cel5', pt: { word: 'Pelé', undercover: 'Diego Maradona', clue: 'Passado Lendário' }, en: { word: 'Pelé', undercover: 'Diego Maradona', clue: 'Historic Reverence' } },
    { id: 'cel6', pt: { word: 'Rafael Nadal', undercover: 'Roger Federer', clue: 'Concentração Absoluta' }, en: { word: 'Rafael Nadal', undercover: 'Roger Federer', clue: 'Intense Focus' } },
    { id: 'cel7', pt: { word: 'Lewis Hamilton', undercover: 'Max Verstappen', clue: 'Pressão no Asfalto' }, en: { word: 'Lewis Hamilton', undercover: 'Max Verstappen', clue: 'Asphalt Pressure' } },
    { id: 'cel8', pt: { word: 'LeBron James', undercover: 'Michael Jordan', clue: 'Presença e Altura' }, en: { word: 'LeBron James', undercover: 'Michael Jordan', clue: 'Presence & Stature' } },
    { id: 'cel9', pt: { word: 'Zlatan Ibrahimović', undercover: 'Karim Benzema', clue: 'Imponência' }, en: { word: 'Zlatan Ibrahimović', undercover: 'Karim Benzema', clue: 'Commanding Stance' } },
    { id: 'cel10', pt: { word: 'Usain Bolt', undercover: 'Michael Phelps', clue: 'Segundos Decisivos' }, en: { word: 'Usain Bolt', undercover: 'Michael Phelps', clue: 'Decisive Seconds' } },
    { id: 'cel11', pt: { word: 'Conor McGregor', undercover: 'Khabib Nurmagomedov', clue: 'Tensão e Confronto' }, en: { word: 'Conor McGregor', undercover: 'Khabib Nurmagomedov', clue: 'Clash & Combat' } },
    { id: 'cel12', pt: { word: 'Novak Djokovic', undercover: 'Carlos Alcaraz', clue: 'Consistência Mental' }, en: { word: 'Novak Djokovic', undercover: 'Carlos Alcaraz', clue: 'Mental Fortitude' } },
    { id: 'cel13', pt: { word: 'Jude Bellingham', undercover: 'Pedri', clue: 'Maturidade Precoce' }, en: { word: 'Jude Bellingham', undercover: 'Pedri', clue: 'Early Promise' } },
    { id: 'cel14', pt: { word: 'Luka Dončić', undercover: 'Stephen Curry', clue: 'Inspiração e Visão' }, en: { word: 'Luka Dončić', undercover: 'Stephen Curry', clue: 'Clutch Play' } },
    { id: 'cel15', pt: { word: 'Kobe Bryant', undercover: 'Shaquille O\'Neal', clue: 'Compromisso Inabalável' }, en: { word: 'Kobe Bryant', undercover: 'Shaquille O\'Neal', clue: 'Relentless Drive' } },
    { id: 'cel16', pt: { word: 'Ayrton Senna', undercover: 'Michael Schumacher', clue: 'Adrenalina e Trajetória' }, en: { word: 'Ayrton Senna', undercover: 'Michael Schumacher', clue: 'Legendary Driving' } },
    { id: 'cel17', pt: { word: 'Mike Tyson', undercover: 'Muhammad Ali', clue: 'Impacto e Ringue' }, en: { word: 'Mike Tyson', undercover: 'Muhammad Ali', clue: 'Ring Impact' } },
    { id: 'cel18', pt: { word: 'Rúben Amorim', undercover: 'Sérgio Conceição', clue: 'Liderança e Carácter' }, en: { word: 'Rúben Amorim', undercover: 'Sérgio Conceição', clue: 'Commanding Spirit' } },
    { id: 'cel19', pt: { word: 'Bruno Fernandes', undercover: 'Bernardo Silva', clue: 'Passe e Inteligência' }, en: { word: 'Bruno Fernandes', undercover: 'Bernardo Silva', clue: 'Game Intelligence' } },
    { id: 'cel20', pt: { word: 'Rafael Leão', undercover: 'João Félix', clue: 'Criatividade e Arranque' }, en: { word: 'Rafael Leão', undercover: 'João Félix', clue: 'Creative Surge' } },

    // Música & Cantores
    { id: 'cel21', pt: { word: 'Taylor Swift', undercover: 'Beyoncé', clue: 'Multidão em Uníssono' }, en: { word: 'Taylor Swift', undercover: 'Beyoncé', clue: 'Singing Stadiums' } },
    { id: 'cel22', pt: { word: 'Michael Jackson', undercover: 'Freddie Mercury', clue: 'Expressão Corporal' }, en: { word: 'Michael Jackson', undercover: 'Freddie Mercury', clue: 'Dynamic Performer' } },
    { id: 'cel23', pt: { word: 'Eminem', undercover: 'Drake', clue: 'Palavras Afiadas' }, en: { word: 'Eminem', undercover: 'Drake', clue: 'Sharp Words' } },
    { id: 'cel24', pt: { word: 'Billie Eilish', undercover: 'Olivia Rodrigo', clue: 'Introspeção' }, en: { word: 'Billie Eilish', undercover: 'Olivia Rodrigo', clue: 'Introspective Vibe' } },
    { id: 'cel25', pt: { word: 'The Weeknd', undercover: 'Bruno Mars', clue: 'Luzes e Sedução' }, en: { word: 'The Weeknd', undercover: 'Bruno Mars', clue: 'Smooth Grooves' } },
    { id: 'cel26', pt: { word: 'Bad Bunny', undercover: 'J Balvin', clue: 'Vibração Quente' }, en: { word: 'Bad Bunny', undercover: 'J Balvin', clue: 'Warm Grooves' } },
    { id: 'cel27', pt: { word: 'Shakira', undercover: 'Jennifer Lopez', clue: 'Dança e Carisma' }, en: { word: 'Shakira', undercover: 'Jennifer Lopez', clue: 'Dance & Rhythm' } },
    { id: 'cel28', pt: { word: 'Adele', undercover: 'Ed Sheeran', clue: 'Sentimento Profundo' }, en: { word: 'Adele', undercover: 'Ed Sheeran', clue: 'Deep Feeling' } },
    { id: 'cel29', pt: { word: 'Dua Lipa', undercover: 'Rihanna', clue: 'Glamour Noturno' }, en: { word: 'Dua Lipa', undercover: 'Rihanna', clue: 'Night Glamour' } },
    { id: 'cel30', pt: { word: 'Post Malone', undercover: 'Travis Scott', clue: 'Estilo Descontraído' }, en: { word: 'Post Malone', undercover: 'Travis Scott', clue: 'Laid-Back Flow' } },
    { id: 'cel31', pt: { word: 'Lady Gaga', undercover: 'Katy Perry', clue: 'Ousadia e Figurino' }, en: { word: 'Lady Gaga', undercover: 'Katy Perry', clue: 'Bold Costumes' } },
    { id: 'cel32', pt: { word: 'Harry Styles', undercover: 'Justin Bieber', clue: 'Adoração Popular' }, en: { word: 'Harry Styles', undercover: 'Justin Bieber', clue: 'Mass Adoration' } },
    { id: 'cel33', pt: { word: 'Madonna', undercover: 'Britney Spears', clue: 'Revolução Musical' }, en: { word: 'Madonna', undercover: 'Britney Spears', clue: 'Pop Revolution' } },
    { id: 'cel34', pt: { word: 'Kendrick Lamar', undercover: 'J. Cole', clue: 'Poesia Contemporânea' }, en: { word: 'Kendrick Lamar', undercover: 'J. Cole', clue: 'Contemporary Poetry' } },
    { id: 'cel35', pt: { word: 'Elton John', undercover: 'Paul McCartney', clue: 'Composição Eterna' }, en: { word: 'Elton John', undercover: 'Paul McCartney', clue: 'Timeless Melodies' } },
    { id: 'cel36', pt: { word: 'Sabrina Carpenter', undercover: 'Ariana Grande', clue: 'Juventude e Melodia' }, en: { word: 'Sabrina Carpenter', undercover: 'Ariana Grande', clue: 'Sweet Melodies' } },

    // Música & Artistas Portugueses
    { id: 'cel37', pt: { word: 'Quim Barreiros', undercover: 'Toy', clue: 'Alegria e Convívio' }, en: { word: 'Quim Barreiros', undercover: 'Toy', clue: 'Festive Cheer' } },
    { id: 'cel38', pt: { word: 'Amália Rodrigues', undercover: 'Mariza', clue: 'Voz Emocionante' }, en: { word: 'Amália Rodrigues', undercover: 'Mariza', clue: 'Emotional Singing' } },
    { id: 'cel39', pt: { word: 'Tony Carreira', undercover: 'Mickael Carreira', clue: 'Baladas Apaixonadas' }, en: { word: 'Tony Carreira', undercover: 'Mickael Carreira', clue: 'Passionate Songs' } },
    { id: 'cel40', pt: { word: 'Anitta', undercover: 'Ivete Sangalo', clue: 'Energia Contagiante' }, en: { word: 'Anitta', undercover: 'Ivete Sangalo', clue: 'Contagious Energy' } },
    { id: 'cel41', pt: { word: 'Slow J', undercover: 'Plutónio', clue: 'Reflexão e Mensagem' }, en: { word: 'Slow J', undercover: 'Plutónio', clue: 'Reflective Verse' } },
    { id: 'cel42', pt: { word: 'Bárbara Bandeira', undercover: 'Carolina Deslandes', clue: 'Sensibilidade Vocal' }, en: { word: 'Bárbara Bandeira', undercover: 'Carolina Deslandes', clue: 'Vocal Sensitivity' } },
    { id: 'cel43', pt: { word: 'Rui Veloso', undercover: 'Jorge Palma', clue: 'Histórias Cantadas' }, en: { word: 'Rui Veloso', undercover: 'Jorge Palma', clue: 'Storyteller Rock' } },
    { id: 'cel44', pt: { word: 'ProfJam', undercover: 'Dillaz', clue: 'Jogos de Palavras' }, en: { word: 'ProfJam', undercover: 'Dillaz', clue: 'Wordplay' } },
    { id: 'cel45', pt: { word: 'Nininho Vaz Maia', undercover: 'David Carreira', clue: 'Ambiente Festivo' }, en: { word: 'Nininho Vaz Maia', undercover: 'David Carreira', clue: 'Upbeat Energy' } },

    // Cinema & Atores
    { id: 'cel46', pt: { word: 'Leonardo DiCaprio', undercover: 'Brad Pitt', clue: 'Dramatismo Intenso' }, en: { word: 'Leonardo DiCaprio', undercover: 'Brad Pitt', clue: 'Dramatic Weight' } },
    { id: 'cel47', pt: { word: 'The Rock', undercover: 'Vin Diesel', clue: 'Presença Física' }, en: { word: 'The Rock', undercover: 'Vin Diesel', clue: 'Physical Power' } },
    { id: 'cel48', pt: { word: 'Tom Cruise', undercover: 'Keanu Reeves', clue: 'Foco e Exigência' }, en: { word: 'Tom Cruise', undercover: 'Keanu Reeves', clue: 'Dedication & Stunts' } },
    { id: 'cel49', pt: { word: 'Zendaya', undercover: 'Jenna Ortega', clue: 'Elegância no Ecrã' }, en: { word: 'Zendaya', undercover: 'Jenna Ortega', clue: 'Screen Presence' } },
    { id: 'cel50', pt: { word: 'Johnny Depp', undercover: 'Robert Downey Jr', clue: 'Excentricidade' }, en: { word: 'Johnny Depp', undercover: 'Robert Downey Jr', clue: 'Eccentric Roles' } },
    { id: 'cel51', pt: { word: 'Will Smith', undercover: 'Denzel Washington', clue: 'Carisma e Firmeza' }, en: { word: 'Will Smith', undercover: 'Denzel Washington', clue: 'Charisma & Gravitas' } },
    { id: 'cel52', pt: { word: 'Margot Robbie', undercover: 'Emma Stone', clue: 'Expressividade' }, en: { word: 'Margot Robbie', undercover: 'Emma Stone', clue: 'Expressive Roles' } },
    { id: 'cel53', pt: { word: 'Ryan Reynolds', undercover: 'Hugh Jackman', clue: 'Ironia e Dinâmica' }, en: { word: 'Ryan Reynolds', undercover: 'Hugh Jackman', clue: 'Playful Rivalry' } },
    { id: 'cel54', pt: { word: 'Cillian Murphy', undercover: 'Joaquin Phoenix', clue: 'Olhar Penetrante' }, en: { word: 'Cillian Murphy', undercover: 'Joaquin Phoenix', clue: 'Haunting Gaze' } },
    { id: 'cel55', pt: { word: 'Pedro Pascal', undercover: 'Oscar Isaac', clue: 'Simpatia Popular' }, en: { word: 'Pedro Pascal', undercover: 'Oscar Isaac', clue: 'Fan Favorite' } },
    { id: 'cel56', pt: { word: 'Timothée Chalamet', undercover: 'Tom Holland', clue: 'Juventude em Destaque' }, en: { word: 'Timothée Chalamet', undercover: 'Tom Holland', clue: 'Youthful Spotlight' } },
    { id: 'cel57', pt: { word: 'Scarlett Johansson', undercover: 'Gal Gadot', clue: 'Determinação' }, en: { word: 'Scarlett Johansson', undercover: 'Gal Gadot', clue: 'Steely Resolve' } },
    { id: 'cel58', pt: { word: 'Morgan Freeman', undercover: 'Samuel L. Jackson', clue: 'Narrativa Solene' }, en: { word: 'Morgan Freeman', undercover: 'Samuel L. Jackson', clue: 'Solemn Narrator' } },
    { id: 'cel59', pt: { word: 'Christian Bale', undercover: 'Heath Ledger', clue: 'Metamorfose Total' }, en: { word: 'Christian Bale', undercover: 'Heath Ledger', clue: 'Complete Metamorphosis' } },
    { id: 'cel60', pt: { word: 'Jim Carrey', undercover: 'Adam Sandler', clue: 'Expressão Facial' }, en: { word: 'Jim Carrey', undercover: 'Adam Sandler', clue: 'Facial Expressions' } },

    // TV & Internet
    { id: 'cel61', pt: { word: 'MrBeast', undercover: 'PewDiePie', clue: 'Produção Desmedida' }, en: { word: 'MrBeast', undercover: 'PewDiePie', clue: 'Massive Scale' } },
    { id: 'cel62', pt: { word: 'Cristina Ferreira', undercover: 'Manuel Luís Goucha', clue: 'Conversa Diária' }, en: { word: 'Cristina Ferreira', undercover: 'Manuel Luís Goucha', clue: 'Daily Dialogue' } },
    { id: 'cel63', pt: { word: 'Fernando Mendes', undercover: 'Vasco Palmeirim', clue: 'Sorrisos e Descontração' }, en: { word: 'Fernando Mendes', undercover: 'Vasco Palmeirim', clue: 'Good Cheer' } },
    { id: 'cel64', pt: { word: 'Elon Musk', undercover: 'Mark Zuckerberg', clue: 'Projeção Tecnológica' }, en: { word: 'Elon Musk', undercover: 'Mark Zuckerberg', clue: 'Tech Ambition' } },
    { id: 'cel65', pt: { word: 'Gordon Ramsay', undercover: 'Ljubomir Stanisic', clue: 'Temperamento Forte' }, en: { word: 'Gordon Ramsay', undercover: 'Ljubomir Stanisic', clue: 'Fiery Temper' } },
    { id: 'cel66', pt: { word: 'Bruno Nogueira', undercover: 'Ricardo Araújo Pereira', clue: 'Visão Crítica' }, en: { word: 'Bruno Nogueira', undercover: 'Ricardo Araújo Pereira', clue: 'Critical Humor' } },
    { id: 'cel67', pt: { word: 'César Mourão', undercover: 'João Manzarra', clue: 'Espontaneidade' }, en: { word: 'César Mourão', undercover: 'João Manzarra', clue: 'Spontaneity' } },
    { id: 'cel68', pt: { word: 'IShowSpeed', undercover: 'Kai Cenat', clue: 'Gritos e Ecrã' }, en: { word: 'IShowSpeed', undercover: 'Kai Cenat', clue: 'Chaotic Streams' } },
    { id: 'cel69', pt: { word: 'Wuant', undercover: 'Windoh', clue: 'Câmara e Quarto' }, en: { word: 'Wuant', undercover: 'Windoh', clue: 'Early Vlogging' } }
  ]
};
