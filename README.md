# 🕵️‍♂️ The Impostor is Sus (O Impostor)

> Um jogo de festa moderno, vibrante e 100% offline de dedução social, estratégia e diversão entre amigos no mesmo telemóvel (*Pass & Play*).

---

## 📖 Índice
- [Visão Geral](#-visão-geral)
- [Como Funciona o Jogo & Regras](#-como-funciona-o-jogo--regras)
  - [Papéis dos Jogadores](#papéis-dos-jogadores)
  - [Fluxo de Jogo](#fluxo-de-jogo)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Estatísticas da Base de Dados](#-estatísticas-da-base-de-dados)
  - [Resumo Geral](#resumo-geral)
  - [Tabela de Categorias e Conteúdo](#tabela-de-categorias-e-conteúdo)
  - [Sistema de Pistas Inteligentes (4 Pistas por Palavra)](#sistema-de-pistas-inteligentes)
- [Stack Tecnológico & Arquitetura](#-stack-tecnológico--arquitetura)
- [Como Executar o Projeto](#-como-executar-o-projeto)

---

## 🌟 Visão Geral

**The Impostor is Sus** é uma aplicação móvel desenvolvida em **React Native** e **Expo**, com foco numa experiência de utilizador rápida, fluida e visualmente marcante através de uma estética **Neobrutalista**.

O jogo foi desenhado para ser jogado presencialmente por **3 a 20+ jogadores**, passando o telemóvel de mão em mão. Funciona **totalmente offline**, sem anúncios intrusivos e sem custos de API ou registo de contas.

---

## 🎮 Como Funciona o Jogo & Regras

### Papéis dos Jogadores:

1. **👥 Civil:**
   - Conhece a **Palavra Secreta** e a **Pista da Ronda**.
   - O seu objetivo é dar pistas subtis durante a conversa para provar que é civil, sem revelar a palavra ao Impostor, e descobrir quem está a fingir.

2. **🕵️‍♂️ Impostor:**
   - **NÃO** conhece a palavra secreta.
   - Conhece apenas a **Pista da Ronda** (caso a opção de pistas esteja ativada).
   - O seu objetivo é misturar-se na conversa, fingir que conhece a palavra através da pista dada pelos outros e tentar adivinhar a palavra no final.

3. **🕶️ Infiltrado (*Undercover* - Opcional):**
   - Recebe uma palavra secreta **ligeiramente diferente** da dos civis (ex: Civis recebem *Cão*, o Infiltrado recebe *Lobo*).
   - Não sabe que é o infiltrado no início e tenta descobrir as diferenças de pistas com os outros jogadores.

---

### Fluxo de Jogo:

```
[ Menu Principal ]
       │
       ▼
[ Configuração de Jogadores & Regras ]
  ├── Adicionar / Remover / Reordenar Jogadores
  ├── Número de Impostores (Automático ou Manual)
  ├── Ativar / Desativar Infiltrado & Pistas
  └── Selecionar Categorias (Oficiais ou Personalizadas)
       │
       ▼
[ Pass & Play (Revelação de Papéis) ]
  └── Cada jogador segura no telemóvel e pressiona o ecrã para ver a sua palavra em segredo
       │
       ▼
[ Temporizador de Discussão & Primeiro a Falar ]
  ├── Sorteio do primeiro jogador a falar
  └── Temporizador com alertas sonoros e visuais (Sem tempo, 1m, 3m, 5m)
       │
       ▼
[ Votação & Eliminação ]
  └── O grupo vota no jogador mais suspeito
       │
       ▼
[ Resultados & Placar da Sessão ]
  ├── Revelação da palavra secreta e papéis
  ├── Adição automática de pontuação (Vitórias de Civis vs Impostores)
  └── Opção de "Jogar Novamente" com os mesmos jogadores
```

---

## ⚡ Funcionalidades Principais

* 📴 **100% Offline & Gratuito:** Zero necessidade de internet, carregamentos instantâneos e sem custos de servidores/APIs.
* 📳 **Feedback Háptico Suave:** Vibração háptica tátil ao carregar em botões, alternar opções, revelar cartas e nas contagens decrescentes.
* 🏆 **Placar da Sessão Persistente (Scoreboard):** Registo das vitórias de cada jogador como Civil ou Impostor ao longo de todas as partidas da noite.
* 🎨 **Temas & Categorias Personalizadas:** Ferramenta integrada para os jogadores criarem os seus próprios temas com palavras e pistas personalizadas.
* 🔄 **Reordenação de Jogadores:** Possibilidade de alterar a ordem física dos jogadores na roda antes do jogo começar.
* ⏱️ **Gestão de Rondas e Temporizador:** Modos de 1 min, 3 min, 5 min ou Sem Limite de Tempo, com sinal sonoro e visual nos últimos segundos.
* 🎭 **Estética Neobrutalista Premium:** Cores contrastantes (amarelo, ciano, vermelho, lilás), sombras sólidas 3D pretas, botões com efeito de pressão elástico (*BouncyButton*) e tipografia arrojada.
* 🌐 **Bilingue (PT-PT e EN):** Suporte total em Português de Portugal (respeitando o vocabulário e expressões nacionais) e Inglês.

---

## 📊 Estatísticas da Base de Dados

### Resumo Geral:
* 🗂️ **Total de Categorias Oficiais:** `17 temas`
* 📝 **Total de Palavras Secretas:** `348 palavras`
* 🕵️ **Total de Palavras Infiltradas (*Undercover*):** `348 variantes`
* 💡 **Total de Pistas Calibradas:** `+720 pistas únicas`
* 🎲 **Sorteio Dinâmico:** 1 pista escolhida aleatoriamente a cada partida

---

### Tabela de Categorias e Conteúdo:

| # | Categoria / Tema | Ficheiro Fonte | N.º Palavras | Exemplos de Palavras |
|---|-------------------|----------------|:------------:|----------------------|
| 1 | ⭐ **Famosos & Celebridades** | `src/data/categories/celebrities.ts` | **69** | Cristiano Ronaldo, Messi, Mbappé, Quim Barreiros, Tony Carreira, Slow J, MrBeast, The Rock, DiCaprio, etc. |
| 2 | 🎮 **Videojogos & Gaming** | `src/data/categories/gaming.ts` | **30** | GTA V, Minecraft, Fortnite, League of Legends, Pokémon, FIFA, Dark Souls, The Last of Us, etc. |
| 3 | 🎬 **Filmes & Séries** | `src/data/categories/pop_culture.ts` | **30** | Star Wars, Harry Potter, Breaking Bad, Stranger Things, Oppenheimer, The Boys, etc. |
| 4 | 🛍️ **Marcas Famosas** | `src/data/categories/brands.ts` | **24** | Apple, Nike, Coca-Cola, Ferrari, PlayStation, IKEA, Starbucks, Continente, etc. |
| 5 | 🌍 **Países & Cidades** | `src/data/categories/countries.ts` | **24** | Portugal, Paris, Roma, Nova Iorque, Tóquio, Islândia, Brasil, Dubai, etc. |
| 6 | 🐾 **Animais** | `src/data/categories/animals.ts` | **20** | Cão, Gato, Elefante, Leão, Pinguim, Golfinho, Águia, Tartaruga, Camaleão, etc. |
| 7 | 🍔 **Comida & Bebida** | `src/data/categories/food.ts` | **20** | Francesinha, Bacalhau, Pastel de Nata, Sushi, Café, Vinho, Cerveja, Sopa, etc. |
| 8 | 🇵🇹 **Cultura de Portugal** | `src/data/categories/portugal.ts` | **20** | Fado, Galo de Barcelos, Torre de Belém, Azulejo, Pastéis de Belém, Caretos, etc. |
| 9 | 📱 **Objetos & Quotidiano** | `src/data/categories/everyday_objects.ts` | **20** | Telemóvel, Chave, Óculos, Guarda-chuva, Mala, Camisola, Caderno, Computador, etc. |
| 10 | 📺 **Anime & Animação** | `src/data/categories/anime.ts` | **15** | Dragon Ball, Naruto, One Piece, Attack on Titan, SpongeBob, Simpsons, etc. |
| 11 | 📍 **Lugares & Espaços** | `src/data/categories/locations.ts` | **12** | Praia, Hospital, Escola, Cinema, Aeroporto, Biblioteca, Estádio, Discoteca, etc. |
| 12 | 💼 **Profissões** | `src/data/categories/professions.ts` | **12** | Médico, Professor, Bombeiro, Polícia, Cozinheiro, Advogado, Astronauta, etc. |
| 13 | 🐉 **Mitos & Lendas** | `src/data/categories/myths.ts` | **12** | Dragão, Vampiro, Unicórnio, Sereia, Lobisomem, Fénix, Múmia, etc. |
| 14 | 🏆 **Desportos** | `src/data/categories/sports.ts` | **10** | Futebol, Ténis, Natação, Ciclismo, Basquetebol, Surf, Boxe, Fórmula 1, etc. |
| 15 | 🚗 **Meios de Transporte** | `src/data/categories/transportation.ts` | **10** | Comboio, Autocarro, Avião, Barco, Bicicleta, Carro, Metro, Mota, etc. |
| 16 | ☀️ **Natureza & Clima** | `src/data/categories/nature.ts` | **10** | Sol, Chuva, Neve, Vento, Montanha, Rio, Floresta, Deserto, Vulcão, etc. |
| 17 | 🎵 **Instrumentos Musicais** | `src/data/categories/music.ts` | **10** | Guitarra, Piano, Bateria, Violino, Flauta, Saxofone, Acordeão, Harpa, etc. |

---

### 💡 Sistema de Pistas Inteligentes:

Para evitar que o Impostor descubra a palavra secreta de forma óbvia ou que o jogo fique desequilibrado, todas as pistas seguem as regras de design de dedução social:

* **Palavras Únicas:** Cada pista é constituída por um único termo abstrato, conceptual ou emocional (ex: *Lealdade*, *Saudade*, *Silêncio*, *Ritmo*).
* **Ambiguidade Inicial:** Antes de saber a palavra, a pista pode encaixar em múltiplos conceitos diferentes.
* **Coerência Imediata:** Assim que a resposta é revelada, a associação torna-se óbvia e elegante.
* **4 Ângulos Diferentes por Palavra:** Cada partida sorteia 1 de 4 pistas independentes, multiplicando a rejogabilidade.

---

## 🛠️ Stack Tecnológico & Arquitetura

* **Framework Principal:** React Native 0.86 / Expo SDK 57 (React 19)
* **Linguagem:** TypeScript
* **Gestão de Estado Global:** Zustand (com `zustand/middleware/persist` via `AsyncStorage`)
* **Ícones:** Lucide Icons (`lucide-react-native`)
* **Feedback Tátil:** Expo Haptics (`expo-haptics`)
* **Áudio & Temporizador:** Expo Audio / Sound (`expo-av`)
* **Estrutura de Ficheiros:**
  ```
  src/
  ├── components/          # Componentes visuais modulares (BouncyButton, CategoryCard, etc.)
  ├── constants/           # Cores e temas Neobrutalistas
  ├── data/                # Base de dados modular de categorias (src/data/categories/*.ts)
  ├── screens/             # Ecrãs do jogo (Setup, Pass & Play, Timer, Voting, Results, etc.)
  ├── store/               # Zustand Game Store (regras, jogadores, pontuações, categorias)
  ├── types/               # Tipos TypeScript do jogo
  └── utils/               # Utilitários de vibração háptica e áudio
  ```

---

## 🚀 Como Executar o Projeto

1. **Instalar Dependências:**
   ```bash
   npm install
   ```

2. **Iniciar o Servidor de Desenvolvimento:**
   ```bash
   npx expo start
   ```

3. **Abrir no Dispositivo:**
   - **Android / iOS:** Abrir a app **Expo Go** e ler o código QR gerado no terminal.
   - **Web:** Pressionar `w` no terminal para testar no navegador.

---

*Desenvolvido com foco em diversão, dedução e design de topo.* 🕵️‍♂️🔥
