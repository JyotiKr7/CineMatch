import { Movie } from "../types.ts";

// 12 Original CineMatch high-fidelity movies preserved with IDs 1 to 12
export const ORIGINAL_12_MOVIES: Movie[] = [
  {
    id: "1",
    title: "Interstellar",
    description: "When Earth becomes uninhabitable, a team of explorers undertakes the most important mission in human history: traveling beyond this galaxy to discover whether mankind has a future among the stars.",
    poster: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=400&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/watch?v=zSWdZATo3Vk",
    releaseYear: 2014,
    language: "English",
    director: "Christopher Nolan",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"],
    genres: ["Sci-Fi", "Drama", "Adventure"],
    keywords: ["space", "wormhole", "time dilation", "father-daughter", "humanity", "gravity"],
    averageRating: 4.8,
    ratingCount: 3120,
    boxOfficePotential: 701.7,
    popularityScore: 98,
    streamingPlatforms: [
      { platform: "Netflix", available: true, priceTier: "Subscription" },
      { platform: "Prime Video", available: true, priceTier: "Rent" },
      { platform: "Disney+", available: false, priceTier: "Subscription" },
      { platform: "JioHotstar", available: false, priceTier: "Free" }
    ],
    sentiment: { positive: 88, neutral: 9, negative: 3 },
    movieSet: "Sci-Fi Odyssey"
  },
  {
    id: "2",
    title: "Dune: Part Two",
    description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future only he can foresee.",
    poster: "https://images.unsplash.com/photo-1547483238-f400e65ccd56?w=400&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/watch?v=Way9Dexny3w",
    releaseYear: 2024,
    language: "English",
    director: "Denis Villeneuve",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Austin Butler", "Florence Pugh"],
    genres: ["Sci-Fi", "Adventure", "Action"],
    keywords: ["desert", "messiah", "sandworm", "prophecy", "revenge", "spice"],
    averageRating: 4.9,
    ratingCount: 2450,
    boxOfficePotential: 712.4,
    popularityScore: 99,
    streamingPlatforms: [
      { platform: "Netflix", available: false, priceTier: "Subscription" },
      { platform: "Prime Video", available: true, priceTier: "Subscription" },
      { platform: "Disney+", available: false, priceTier: "Subscription" },
      { platform: "JioHotstar", available: true, priceTier: "Subscription" }
    ],
    sentiment: { positive: 91, neutral: 6, negative: 3 },
    movieSet: "Dazzling Space Explorations"
  },
  {
    id: "3",
    title: "Oppenheimer",
    description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II, showing the moral gravity and subsequent political fallout.",
    poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=1200&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/watch?v=uYPbbksJxIg",
    releaseYear: 2023,
    language: "English",
    director: "Christopher Nolan",
    cast: ["Cillian Murphy", "Emily Blunt", "Matt Damon", "Robert Downey Jr.", "Florence Pugh"],
    genres: ["Drama", "Biography", "History"],
    keywords: ["atomic bomb", "world war ii", "physicist", "quantum mechanics", "guilt", "political trial"],
    averageRating: 4.7,
    ratingCount: 1890,
    boxOfficePotential: 957.3,
    popularityScore: 94,
    streamingPlatforms: [
      { platform: "Netflix", available: true, priceTier: "Subscription" },
      { platform: "Prime Video", available: true, priceTier: "Subscription" },
      { platform: "Disney+", available: false, priceTier: "Subscription" },
      { platform: "JioHotstar", available: false, priceTier: "Free" }
    ],
    sentiment: { positive: 84, neutral: 12, negative: 4 },
    movieSet: "Modern Biographical Masterpieces"
  },
  {
    id: "4",
    title: "Spirited Away",
    description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.",
    poster: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/watch?v=ByXuk9QqQkk",
    releaseYear: 2001,
    language: "Japanese",
    director: "Hayao Miyazaki",
    cast: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki", "Takashi Naito"],
    genres: ["Animation", "Fantasy", "Family"],
    keywords: ["animation", "spirits", "witch", "dragon", "bathhouse", "courage", "coming of age"],
    averageRating: 4.9,
    ratingCount: 3500,
    boxOfficePotential: 395.8,
    popularityScore: 96,
    streamingPlatforms: [
      { platform: "Netflix", available: true, priceTier: "Subscription" },
      { platform: "Prime Video", available: false, priceTier: "Rent" },
      { platform: "Disney+", available: false, priceTier: "Subscription" },
      { platform: "JioHotstar", available: false, priceTier: "Subscription" }
    ],
    sentiment: { positive: 94, neutral: 5, negative: 1 },
    movieSet: "Ghibli & Hand-Drawn Magic"
  },
  {
    id: "5",
    title: "Parasite",
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=1200&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/watch?v=SEUXfv87Wpk",
    releaseYear: 2019,
    language: "Korean",
    director: "Bong Joon-ho",
    cast: ["Song Kang-ho", "Lee Sun-kyun", "Choi Woo-shik", "Park So-dam"],
    genres: ["Thriller", "Drama", "Comedy"],
    keywords: ["class divide", "con art", "mansion", "rainstorm", "infiltration", "dark comedy"],
    averageRating: 4.8,
    ratingCount: 2900,
    boxOfficePotential: 263.1,
    popularityScore: 93,
    streamingPlatforms: [
      { platform: "Netflix", available: true, priceTier: "Subscription" },
      { platform: "Prime Video", available: true, priceTier: "Rent" },
      { platform: "Disney+", available: false, priceTier: "Subscription" },
      { platform: "JioHotstar", available: true, priceTier: "Free" }
    ],
    sentiment: { positive: 89, neutral: 8, negative: 3 },
    movieSet: "Dark Contemporary Satire"
  },
  {
    id: "6",
    title: "The Dark Knight",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    poster: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=400&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/watch?v=EXeTwQWrcwY",
    releaseYear: 2008,
    language: "English",
    director: "Christopher Nolan",
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Maggie Gyllenhaal", "Gary Oldman"],
    genres: ["Action", "Crime", "Drama"],
    keywords: ["joker", "vigilante", "chaos", "corrupt city", "justice", "psychological", "hero"],
    averageRating: 4.9,
    ratingCount: 5200,
    boxOfficePotential: 1006.2,
    popularityScore: 97,
    streamingPlatforms: [
      { platform: "Netflix", available: true, priceTier: "Subscription" },
      { platform: "Prime Video", available: true, priceTier: "Subscription" },
      { platform: "Disney+", available: false, priceTier: "Subscription" },
      { platform: "JioHotstar", available: false, priceTier: "Subscription" }
    ],
    sentiment: { positive: 93, neutral: 5, negative: 2 },
    movieSet: "Nolan Cinematic Universe"
  },
  {
    id: "7",
    title: "Everything Everywhere All at Once",
    description: "A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save existence by exploring other universes and connecting with the lives she could have led.",
    poster: "https://images.unsplash.com/photo-1569074187119-c87815b476da?w=400&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/watch?v=wxN1T1uxQ2g",
    releaseYear: 2022,
    language: "English",
    director: "Daniel Kwan",
    cast: ["Michelle Yeoh", "Stephanie Hsu", "Ke Huy Quan", "Jamie Lee Curtis"],
    genres: ["Sci-Fi", "Comedy", "Action"],
    keywords: ["multiverse", "immigrant family", "nihilism", "laundromat", "taxes", "existentialism", "love"],
    averageRating: 4.6,
    ratingCount: 1600,
    boxOfficePotential: 143.4,
    popularityScore: 90,
    streamingPlatforms: [
      { platform: "Netflix", available: false, priceTier: "Subscription" },
      { platform: "Prime Video", available: true, priceTier: "Subscription" },
      { platform: "Disney+", available: false, priceTier: "Subscription" },
      { platform: "JioHotstar", available: true, priceTier: "Rent" }
    ],
    sentiment: { positive: 81, neutral: 11, negative: 8 },
    movieSet: "Cyberpunk & Tech Sagas"
  },
  {
    id: "8",
    title: "La La Land",
    description: "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future with their emotional bond.",
    poster: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/watch?v=0pdqf4P9MB8",
    releaseYear: 2016,
    language: "English",
    director: "Damien Chazelle",
    cast: ["Ryan Gosling", "Emma Stone", "John Legend", "Rosemarie DeWitt"],
    genres: ["Romance", "Musical", "Drama"],
    keywords: ["jazz", "hollywood", "audition", "sunset", "dreams", "heartbreak", "tap dance"],
    averageRating: 4.5,
    ratingCount: 2100,
    boxOfficePotential: 447.4,
    popularityScore: 89,
    streamingPlatforms: [
      { platform: "Netflix", available: true, priceTier: "Subscription" },
      { platform: "Prime Video", available: true, priceTier: "Rent" },
      { platform: "Disney+", available: false, priceTier: "Subscription" },
      { platform: "JioHotstar", available: false, priceTier: "Free" }
    ],
    sentiment: { positive: 79, neutral: 14, negative: 7 },
    movieSet: "Heartfelt Romances"
  },
  {
    id: "9",
    title: "Midsommar",
    description: "A couple travels to Sweden to visit their friend's rural hometown for its fabled midsummer festival, but what begins as an idyllic retreat quickly devolves into an increasingly violent, bizarre pagan competition.",
    poster: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=400&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?w=1200&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/watch?v=1VnghhyOG8s",
    releaseYear: 2019,
    language: "English",
    director: "Ari Aster",
    cast: ["Florence Pugh", "Jack Reynor", "William Jackson Harper", "Will Poulter"],
    genres: ["Horror", "Mystery", "Drama"],
    keywords: ["pagan sect", "cult", "midsummer", "sweden", "breakup", "grief", "sunlit horror"],
    averageRating: 4.2,
    ratingCount: 1400,
    boxOfficePotential: 48.2,
    popularityScore: 85,
    streamingPlatforms: [
      { platform: "Netflix", available: false, priceTier: "Subscription" },
      { platform: "Prime Video", available: true, priceTier: "Subscription" },
      { platform: "Disney+", available: false, priceTier: "Subscription" },
      { platform: "JioHotstar", available: false, priceTier: "Rent" }
    ],
    sentiment: { positive: 68, neutral: 18, negative: 14 },
    movieSet: "Eerie Horror & Cults"
  },
  {
    id: "10",
    title: "The Grand Budapest Hotel",
    description: "A writer relates his adventures at a renowned European resort hotel under the guidance of Gustave H, a legendary concierge, and Zero Moustafa, the lobby boy who becomes his most trusted friend.",
    poster: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=400&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1563089145-599997674d42?w=1200&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/watch?v=1Fg5iWmQjwk",
    releaseYear: 2014,
    language: "English",
    director: "Wes Anderson",
    cast: ["Ralph Fiennes", "Tony Revolori", "Saoirse Ronan", "Adrien Brody", "Willem Dafoe"],
    genres: ["Comedy", "Adventure", "Drama"],
    keywords: ["hotel", "art theft", "concierge", "symmetry", "pastels", "heirloom", "friendship"],
    averageRating: 4.6,
    ratingCount: 1950,
    boxOfficePotential: 172.9,
    popularityScore: 92,
    streamingPlatforms: [
      { platform: "Netflix", available: true, priceTier: "Subscription" },
      { platform: "Prime Video", available: true, priceTier: "Rent" },
      { platform: "Disney+", available: true, priceTier: "Subscription" },
      { platform: "JioHotstar", available: false, priceTier: "Free" }
    ],
    sentiment: { positive: 83, neutral: 13, negative: 4 },
    movieSet: "Sun-drenched Summer Ventures"
  },
  {
    id: "11",
    title: "Spider-Man: Across the Spider-Verse",
    description: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence. When the heroes clash on how to handle a new threat, Miles must redefine what it means to be a hero.",
    poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=1200&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/watch?v=shW9i6k8cB0",
    releaseYear: 2023,
    language: "English",
    director: "Joaquim Dos Santos",
    cast: ["Shameik Moore", "Hailee Steinfeld", "Oscar Isaac", "Jake Johnson"],
    genres: ["Animation", "Action", "Adventure", "Sci-Fi"],
    keywords: ["multiverse", "spider-man", "canon event", "destiny", "artistic animation", "gwen stacy"],
    averageRating: 4.9,
    ratingCount: 2900,
    boxOfficePotential: 690.5,
    popularityScore: 98,
    streamingPlatforms: [
      { platform: "Netflix", available: true, priceTier: "Subscription" },
      { platform: "Prime Video", available: true, priceTier: "Subscription" },
      { platform: "Disney+", available: false, priceTier: "Subscription" },
      { platform: "JioHotstar", available: true, priceTier: "Subscription" }
    ],
    sentiment: { positive: 92, neutral: 6, negative: 2 },
    movieSet: "Family & Kids Adventures"
  },
  {
    id: "12",
    title: "Whiplash",
    description: "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student's potential.",
    poster: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=1200&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/watch?v=7d_jQPxy90o",
    releaseYear: 2014,
    language: "English",
    director: "Damien Chazelle",
    cast: ["Miles Teller", "J.K. Simmons", "Paul Reiser", "Melissa Benoist"],
    genres: ["Drama", "Music"],
    keywords: ["jazz drumming", "tempo", "perfectionist", "abuse", "obsession", "car crash", "blood tears"],
    averageRating: 4.8,
    ratingCount: 2200,
    boxOfficePotential: 49.0,
    popularityScore: 94,
    streamingPlatforms: [
      { platform: "Netflix", available: true, priceTier: "Subscription" },
      { platform: "Prime Video", available: true, priceTier: "Rent" },
      { platform: "Disney+", available: false, priceTier: "Subscription" },
      { platform: "JioHotstar", available: false, priceTier: "Free" }
    ],
    sentiment: { positive: 87, neutral: 10, negative: 3 },
    movieSet: "Rhythmic Musicals"
  }
];

// Definition of 20 distinct sets
export const MOVIE_SETS_NAMES = [
  "Sci-Fi Odyssey",                 // 1
  "Nolan Cinematic Universe",       // 2
  "Cyberpunk & Tech Sagas",         // 3
  "Mind-bending Thrillers",         // 4
  "Ghibli & Hand-Drawn Magic",      // 5
  "Classic Crime Chronicles",       // 6
  "Adrenaline & Action Heroes",     // 7
  "Eerie Horror & Cults",           // 8
  "Heartfelt Romances",             // 9
  "Modern Biographical Masterpieces",// 10
  "Rhythmic Musicals",              // 11
  "High-Stakes Sports Dramas",      // 12
  "Epic Fantasy Legends",           // 13
  "Enigmatic Detective Whodunits",  // 14
  "Dark Contemporary Satire",       // 15
  "Sun-drenched Summer Ventures",   // 16
  "Family & Kids Adventures",       // 17
  "Dazzling Space Explorations",    // 18
  "Retro 80s Neon Classics",        // 19
  "Underdog Triumphs"               // 20
];

// Rich structural templates to generate the remaining 88 movies
// To reach exactly 100 high-fidelity unique movies total!
const TEMPLATES_88: Partial<Movie>[] = [
  // SET 1: Sci-Fi Odyssey (Needs 4)
  {
    title: "Ad Astra: Hidden Frontiers",
    description: "An astronaut undertakes a rogue mission to Neptune to find his father's lost spaceship, uncovering a mysterious pulse threatening all power life-support grids on Earth.",
    genres: ["Sci-Fi", "Adventure", "Thriller"],
    director: "Brad Pitt",
    cast: ["Brad Pitt", "Tommy Lee Jones", "Ruth Negga", "Donald Sutherland"],
    keywords: ["neptune", "space travel", "isolation", "father-son", "stellar odyssey"],
    movieSet: "Sci-Fi Odyssey"
  },
  {
    title: "Project Hail Mary",
    description: "The sole survivor of a desperate astrobiological mission must use his physics expertise and code-breaking grit to save Earth, aided by an unexpected extraterrestrial engineer.",
    genres: ["Sci-Fi", "Drama", "Adventure"],
    director: "Drew Goddard",
    cast: ["Ryan Gosling", "Sandra Hüller", "Thomas Newman", "Andy Weir"],
    keywords: ["survival", "astrobiology", "astronomy", "extra-terrestrial", "science solving"],
    movieSet: "Sci-Fi Odyssey"
  },
  {
    title: "Europa Report: Deep Ice",
    description: "An archival documentary-style sci-fi thriller following a private space crew searching for cellular alien life underneath Europa's vast, dark subterranean oceans.",
    genres: ["Sci-Fi", "Thriller", "Adventure"],
    director: "Sebastián Cordero",
    cast: ["Christian Camargo", "Anamaria Marinca", "Michael Nyqvist", "Daniel Wu"],
    keywords: ["jupiter", "europa moon", "deep ice", "subterranean monster", "found footage"],
    movieSet: "Sci-Fi Odyssey"
  },
  {
    title: "Sphere of Solitude",
    description: "A research team locates a perfectly reflective golden orb deep beneath the Pacific floor, only to realize the sphere responds directly to the crew's dark psychological phobias.",
    genres: ["Sci-Fi", "Mystery", "Thriller"],
    director: "Barry Levinson",
    cast: ["Dustin Hoffman", "Sharon Stone", "Samuel L. Jackson", "Peter Coyote"],
    keywords: ["deep ocean", "spherical anomaly", "psychic manifestations", "claustrophobia"],
    movieSet: "Sci-Fi Odyssey"
  },

  // SET 2: Nolan Cinematic Universe (Needs 4)
  {
    title: "Tenet: Chrono Reverse",
    description: "A secret operative is armed with a singular weapon—time inversion—to prevent an apocalyptic nuclear conflict orchestrated by an oligarch whispering from the future.",
    genres: ["Action", "Sci-Fi", "Thriller"],
    director: "Christopher Nolan",
    cast: ["John David Washington", "Robert Pattinson", "Elizabeth Debicki", "Kenneth Branagh"],
    keywords: ["time inversion", "temporary pincer movement", "future message", "cohesive physics"],
    movieSet: "Nolan Cinematic Universe"
  },
  {
    title: "Inception: Dream State",
    description: "A skilled thief extracts confidential corporate secrets from deep within the subconscious mind, but must pull off the impossible inverse task: planting an organic idea.",
    genres: ["Sci-Fi", "Action", "Thriller"],
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"],
    keywords: ["dreams", "subconscious layer", "limbo", "totem", "gravity-defying", "heist"],
    movieSet: "Nolan Cinematic Universe"
  },
  {
    title: "The Prestige: Dual Illusion",
    description: "In turn-of-the-century London, two legendary stage magicians engage in a competitive battle of vanity, sacrifice, and dark electricity to craft the ultimate teleportation trick.",
    genres: ["Drama", "Mystery", "Thriller"],
    director: "Christopher Nolan",
    cast: ["Hugh Jackman", "Christian Bale", "Scarlett Johansson", "David Bowie"],
    keywords: ["tesla coil", "clones", "rivalry", "illusionist", "obsession", "magic diary"],
    movieSet: "Nolan Cinematic Universe"
  },
  {
    title: "Memento Mori",
    description: "A man suffering from short-term anterograde amnesia uses Polaroid notes and elaborate tattoos to hunt down the assailant who murdered his wife, running in a backward narrative timeline.",
    genres: ["Mystery", "Thriller", "Drama"],
    director: "Christopher Nolan",
    cast: ["Guy Pearce", "Carrie-Anne Moss", "Joe Pantoliano", "Mark Boone Junior"],
    keywords: ["amnesia", "reverse timeline", "polaroid", "betrayal", "faulty memories"],
    movieSet: "Nolan Cinematic Universe"
  },

  // SET 3: Cyberpunk & Tech Sagas (Needs 4)
  {
    title: "Blade Runner: 2049",
    description: "A young replicant blade runner unearths a long-buried secret that could plunge what remains of human-synthetic co-existence into complete anarchy.",
    genres: ["Sci-Fi", "Mystery", "Drama"],
    director: "Denis Villeneuve",
    cast: ["Ryan Gosling", "Harrison Ford", "Ana de Armas", "Robin Wright", "Jared Leto"],
    keywords: ["replicant", "neon city", "hologram artificial companion", "rainstorm", "artificial intelligence"],
    movieSet: "Cyberpunk & Tech Sagas"
  },
  {
    title: "Ex Machina: Neural Grid",
    description: "A programmer is selected to administer a Turing test on an extraordinarily advanced, highly seductive humanist gynoid at a reclusive technology billionaire's private estate.",
    genres: ["Sci-Fi", "Thriller", "Drama"],
    director: "Alex Garland",
    cast: ["Domhnall Gleeson", "Alicia Vikander", "Oscar Isaac", "Sonoya Mizuno"],
    keywords: ["android", "turing test", "manipulation", "rich tech mogul", "surveillance glass"],
    movieSet: "Cyberpunk & Tech Sagas"
  },
  {
    title: "The Matrix: Resurrections",
    description: "Neo is trapped inside a modern, sterile designer simulation that feels hauntingly familiar, until a new rebel cell awakens him to fight a vastly improved machine architect.",
    genres: ["Sci-Fi", "Action", "Adventure"],
    director: "Lana Wachowski",
    cast: ["Keanu Reeves", "Carrie-Anne Moss", "Yahya Abdul-Mateen II", "Jessica Henwick"],
    keywords: ["simulation", "digital savior", "sentinel bots", "red pill", "gravity hacking"],
    movieSet: "Cyberpunk & Tech Sagas"
  },
  {
    title: "Neuromancer Echoes",
    description: "A damaged console cowboy is hired by an enigmatic cybernetic soldier to pull off the ultimate global cyberspace data-heist against a powerful dual artificial intelligence construct.",
    genres: ["Sci-Fi", "Action", "Thriller"],
    director: "William Gibson",
    cast: ["Dane DeHaan", "Zazie Beetz", "Willem Dafoe", "Tilda Swinton"],
    keywords: ["cyberspace", "deck hacker", "combative artificial intelligence", "chiba city", "neon noir"],
    movieSet: "Cyberpunk & Tech Sagas"
  },

  // SET 4: Mind-bending Thrillers (Needs 5 - no original in here initially)
  {
    title: "Shutter Island",
    description: "A deputy US Marshal investigates the bizarre disappearance of a patient from an isolated, heavily fortified mental hospital for the criminally insane on a storm-lashed island.",
    genres: ["Thriller", "Mystery", "Drama"],
    director: "Martin Scorsese",
    cast: ["Leonardo DiCaprio", "Mark Ruffalo", "Ben Kingsley", "Michelle Williams"],
    keywords: ["asylum", "delusion", "lighthouse", "haunting twist", "lost identity", "grief"],
    movieSet: "Mind-bending Thrillers"
  },
  {
    title: "The Sixth Sense",
    description: "A child psychologist treats an introverted young boy who has a terrifying secret: he sees dead people walking among the living, unaware that they are deceased.",
    genres: ["Thriller", "Drama", "Mystery"],
    director: "M. Night Shyamalan",
    cast: ["Bruce Willis", "Haley Joel Osment", "Toni Collette", "Olivia Williams"],
    keywords: ["ghosts", "haunted boy", "psychological trauma", "unspoken secrets", "ultimate twist"],
    movieSet: "Mind-bending Thrillers"
  },
  {
    title: "Black Swan: Mirrors",
    description: "A fragile ballet dancer struggles to maintain her severe sanity after winning the lead role in Swan Lake, threatened by a toxic, highly competitive double dancer.",
    genres: ["Drama", "Thriller", "Horror"],
    director: "Darren Aronofsky",
    cast: ["Natalie Portman", "Mila Kunis", "Vincent Cassel", "Winona Ryder"],
    keywords: ["ballet", "hallucination", "obsession", "fractured mirrors", "artistic pressure"],
    movieSet: "Mind-bending Thrillers"
  },
  {
    title: "Coherence: Dual Realities",
    description: "During a rare celestial comet crossing, a cozy dinner party of eight tight-knit friends unearths a baffling split in reality, with identical dark houses overlapping.",
    genres: ["Sci-Fi", "Thriller", "Mystery"],
    director: "James Ward Byrkit",
    cast: ["Emily Baldoni", "Maury Sterling", "Nicholas Brendon", "Lorene Scafaria"],
    keywords: ["comet", "schrodinger cat", "doppelganger", "multiverse breakdown", "paranoia"],
    movieSet: "Mind-bending Thrillers"
  },
  {
    title: "Mulholland Drive Echoes",
    description: "An aspiring young actress arriving in Los Angeles meets a mysterious amnesiac woman recovering from a car crash, embarking on a dreamlike exploration of Hollywood's dark corners.",
    genres: ["Mystery", "Thriller", "Drama"],
    director: "David Lynch",
    cast: ["Naomi Watts", "Laura Harring", "Justin Theroux", "Ann Miller"],
    keywords: ["dreamlike logic", "identity swap", "club silencio", "blue key box", "hollywood mystery"],
    movieSet: "Mind-bending Thrillers"
  },

  // SET 5: Ghibli & Hand-Drawn Magic (Needs 4)
  {
    title: "My Neighbor Totoro",
    description: "Two young sisters relocate to an old country house to be near their ailing hospitalized mother, discovering friendly forest spirits like a giant furry protector and a catbus.",
    genres: ["Animation", "Fantasy", "Family"],
    director: "Hayao Miyazaki",
    cast: ["Chika Sakamoto", "Noriko Hidaka", "Shigesato Itoi", "Sumi Shimamoto"],
    keywords: ["forest spirits", "catbus", "countryside", "childhood wonder", "gorgeous nature"],
    movieSet: "Ghibli & Hand-Drawn Magic"
  },
  {
    title: "Howl's Moving Castle",
    description: "An insecure young hatter is transformed into a brittle old woman by a spiteful witch, seeking shelter in the legendary, mechanical walking castle of an eccentric young wizard.",
    genres: ["Animation", "Fantasy", "Adventure"],
    director: "Hayao Miyazaki",
    cast: ["Chieko Baisho", "Takuya Kimura", "Akihiro Miwa", "Ryunosuke Kamiki"],
    keywords: ["curse", "wizard", "fire demon", "walking castle", "gorgeous steampunk", "war tragedy"],
    movieSet: "Ghibli & Hand-Drawn Magic"
  },
  {
    title: "Princess Mononoke",
    description: "An exiled young prince is infected by a demonic curse while defending his village, traveling to the west to find a peace between industrial humans and vengeful forest gods.",
    genres: ["Animation", "Fantasy", "Adventure"],
    director: "Hayao Miyazaki",
    cast: ["Yoji Matsuda", "Yuriko Ishida", "Yuko Tanaka", "Kaoru Kobayashi"],
    keywords: ["forest gods", "wolf princess", "nature vs steel", "demonic curse", "peace seeking"],
    movieSet: "Ghibli & Hand-Drawn Magic"
  },
  {
    title: "Kiki's Delivery Service",
    description: "A resourcefully independent 13-year-old trainee witch relocates to a seaside European town with her witty black cat, launching a flying potion and bakery courier service.",
    genres: ["Animation", "Family", "Fantasy"],
    director: "Hayao Miyazaki",
    cast: ["Minami Takayama", "Rei Sakuma", "Keiko Toda", "Kappei Yamaguchi"],
    keywords: ["witch trainee", "talking cat", "delivery startup", "growing up insecurities", "nostalgia"],
    movieSet: "Ghibli & Hand-Drawn Magic"
  },

  // SET 6: Classic Crime Chronicles (Needs 5 - no original initially)
  {
    title: "The Godfather: Legacy",
    description: "An organized crime dynasty's aging, charismatic patriarch transfers control of his underground empire to his reluctant youngest war-hero son, lighting a fuse of betrayal.",
    genres: ["Crime", "Drama"],
    director: "Francis Ford Coppola",
    cast: ["Marlon Brando", "Al Pacino", "James Caan", "Diane Keaton"],
    keywords: ["mafia patriarch", "family duty", "sicilian heritage", "mafia revenge", "corrupt cops"],
    movieSet: "Classic Crime Chronicles"
  },
  {
    title: "Goodfellas: Street Wise",
    description: "The kinetic, music-heavy rise and subsequent paranoid fallout of a young Irish-Italian Brooklyn boy climbing the ladder of a neighborhood mob crew under psychotic heavy hitters.",
    genres: ["Crime", "Drama", "Biography"],
    director: "Martin Scorsese",
    cast: ["Robert De Niro", "Ray Liotta", "Joe Pesci", "Lorraine Bracco"],
    keywords: ["wiseguys", "heist robbery", "fbi wiretap", "coke paranoia", "funny how", "brooklyn streets"],
    movieSet: "Classic Crime Chronicles"
  },
  {
    title: "Casino: Gold Dust",
    description: "An expert sports handicapper is sent containing suitcases of cash to run Tangiers casino in Las Vegas, but his absolute empire is slowly torn apart by a volatile enforcer.",
    genres: ["Crime", "Drama"],
    director: "Martin Scorsese",
    cast: ["Robert De Niro", "Sharon Stone", "Joe Pesci", "James Woods"],
    keywords: ["las vegas", "money laundering", "mob bosses", "jealous wife", "high roller pits"],
    movieSet: "Classic Crime Chronicles"
  },
  {
    title: "Scarface: Cocaine Empire",
    description: "A determined Cuban refugee arrives destitute in 1980s Miami, swiftly climbing to the absolute top of a violent cocaine empire before descending into ego-maniacal paranoia.",
    genres: ["Crime", "Drama"],
    director: "Brian De Palma",
    cast: ["Al Pacino", "Steven Bauer", "Michelle Pfeiffer", "Mary Elizabeth Mastrantonio"],
    keywords: ["miami crime", "refugee kingpin", "m203 chainsaw", "say hello to my little friend", "overdose"],
    movieSet: "Classic Crime Chronicles"
  },
  {
    title: "The Irishman: End of Days",
    description: "An elderly labor union official and professional hitman reflects on his life's long work, specifically his tight, tragic involvement with charismatic labor leader Jimmy Hoffa.",
    genres: ["Crime", "Drama", "History"],
    director: "Martin Scorsese",
    cast: ["Robert De Niro", "Al Pacino", "Joe Pesci", "Harvey Keitel"],
    keywords: ["mob hitman", "labor unions", " Hoffa case", "aging regret", "historical timelines"],
    movieSet: "Classic Crime Chronicles"
  },

  // SET 7: Adrenaline & Action Heroes (Needs 5 - no original initially)
  {
    title: "John Wick: Chapter 4",
    description: "The legendary hitman unearths a pathway to conquering the High Table guild, but must duel an elegant global marquis and army of assassins across Tokyo and Paris.",
    genres: ["Action", "Thriller", "Crime"],
    director: "Chad Stahelski",
    cast: ["Keanu Reeves", "Donnie Yen", "Bill Skarsgård", "Laurence Fishburne"],
    keywords: ["assassins guild", "neon bulletproof suits", "sword gunplay", "sacred duel", "continental hotel"],
    movieSet: "Adrenaline & Action Heroes"
  },
  {
    title: "Mad Max: Fury Road",
    description: "In a sun-scorched post-apocalyptic desert wasteland, a silent survivor joins forces with a fierce rebel general seeking to escape a cruel warlord's citadel with his precious wives.",
    genres: ["Action", "Sci-Fi", "Adventure"],
    director: "George Miller",
    cast: ["Tom Hardy", "Charlize Theron", "Nicholas Hoult", "Hugh Keays-Byrne"],
    keywords: ["post apocalyptic desert", "nitro vehicles", "war rig battle", "survival chase", "flame guitar"],
    movieSet: "Adrenaline & Action Heroes"
  },
  {
    title: "Mission Impossible: Fallout",
    description: "An elite espionage squad must scramble to track down missing nuclear plutonium core before a sinister syndicate can trigger an artificial global famine catastrophe.",
    genres: ["Action", "Adventure", "Thriller"],
    director: "Christopher McQuarrie",
    cast: ["Tom Cruise", "Henry Cavill", "Ving Rhames", "Rebecca Ferguson"],
    keywords: ["halo jump", "paris motorbike chase", "helicopter duel", "undercover threat", "face mask tech"],
    movieSet: "Adrenaline & Action Heroes"
  },
  {
    title: "The Raid: Redemption",
    description: "A rookie SWAT squad becomes trapped inside a run-down, heavily fortified tenement fortress governed by a ruthless drug lord and his high-flying martial arts enforcers.",
    genres: ["Action", "Thriller", "Crime"],
    director: "Gareth Evans",
    cast: ["Iko Uwais", "Joe Taslim", "Donny Alamsyah", "Yayan Ruhian"],
    keywords: ["pencak silat martial arts", "tenement raid", "close combat", "survival brawl", "heavy tactical"],
    movieSet: "Adrenaline & Action Heroes"
  },
  {
    title: "Gladiator: Blood & Sand",
    description: "A betrayed, heroic Roman general is enslaved by a corrupt emperor's jealous son, fighting his way through the gladiator colosseum pits to exact absolute justice.",
    genres: ["Action", "Drama", "History"],
    director: "Ridley Scott",
    cast: ["Russell Crowe", "Joaquin Phoenix", "Connie Nielsen", "Oliver Reed"],
    keywords: ["roman colosseum", "betrayed general", "chariot battles", "honor", "decapitations", "empire"],
    movieSet: "Adrenaline & Action Heroes"
  },

  // SET 8: Eerie Horror & Cults (Needs 4)
  {
    title: "Hereditary: Roots",
    description: "After a mysterious family matriarch passes, her quiet daughter and grandchildren begin finding chilling patterns of demonic genetic inheritances and pagan hex sigils.",
    genres: ["Horror", "Drama", "Mystery"],
    director: "Ari Aster",
    cast: ["Toni Collette", "Alex Wolff", "Milly Shapiro", "Gabriel Byrne"],
    keywords: ["demonic king paimon", "grief trauma", "beheadings", "cult", "miniature dollhouses", "possessions"],
    movieSet: "Eerie Horror & Cults"
  },
  {
    title: "The Conjuring: Files",
    description: "Paranormal investigators explore a remote, weather-worn Rhode Island homestead where a farm family is being terrorized by a demonic witch holding ancestral grudges.",
    genres: ["Horror", "Mystery", "Thriller"],
    director: "James Wan",
    cast: ["Vera Farmiga", "Patrick Wilson", "Lili Taylor", "Ron Livingston"],
    keywords: ["haunted house", "exorcism Warrens", "clapping shadow", "demonic witch portrait", "creaky floorboards"],
    movieSet: "Eerie Horror & Cults"
  },
  {
    title: "The Lighthouse",
    description: "Two weather-beaten lighthouse keepers isolated on a storm-lashed New England rock in the 1890s lose their sanity, haunted by sea Sirens, seagull curses, and rum-soaked madness.",
    genres: ["Horror", "Drama", "Fantasy"],
    director: "Robert Eggers",
    cast: ["Willem Dafoe", "Robert Pattinson", "Valeriia Karaman"],
    keywords: ["monochrome vintage formatting", "insane keepers", "kraken siren", "farting", "seagull ghost", "light of the lens"],
    movieSet: "Eerie Horror & Cults"
  },
  {
    title: "The Witch: New England Folktale",
    description: "In 1630s colonial New England, a devout Puritan family is exiled to the border of an ancient forest, falling prey to witchcraft, animal possession, and covenant black magic.",
    genres: ["Horror", "Drama", "Mystery"],
    director: "Robert Eggers",
    cast: ["Anya Taylor-Joy", "Ralph Ineson", "Kate Dickie", "Harvey Scrimshaw"],
    keywords: ["witch in woods", "black phillip goat", "wouldst thou live deliciously", "puritan exile", "pagan flying"],
    movieSet: "Eerie Horror & Cults"
  },

  // SET 9: Heartfelt Romances (Needs 4)
  {
    title: "Before Sunrise",
    description: "An American college student tourist and a French girl meet by chance on a transnational train, deciding to spend one single night walking through beautiful night Vienna together.",
    genres: ["Romance", "Drama"],
    director: "Richard Linklater",
    cast: ["Ethan Hawke", "Julie Delpy", "Andrea Eckert"],
    keywords: ["single night conversation", "vienna alleys", "temporary connection", "young wanderers", "poetic intimacy"],
    movieSet: "Heartfelt Romances"
  },
  {
    title: "About Time: Echoes",
    description: "Upon turning 21, a young British lawyer is told by his father that the men in their family possess an incredible inheritance: the physical capability to travel back in time over their own lives.",
    genres: ["Romance", "Fantasy", "Drama"],
    director: "Richard Curtis",
    cast: ["Domhnall Gleeson", "Rachel McAdams", "Bill Nighy", "Margot Robbie"],
    keywords: ["time travel closet", "british wedding rainstorm", "fatherly wisdom", "soulmates", "enjoying the day"],
    movieSet: "Heartfelt Romances"
  },
  {
    title: "The Notebook: Letters",
    description: "An elderly gentleman reads a beautiful, handwritten romance journal in a nursing home to a fellow patient, relating a story of two star-crossed young lovers in the 1940s.",
    genres: ["Romance", "Drama"],
    director: "Nick Cassavetes",
    cast: ["Ryan Gosling", "Rachel McAdams", "James Garner", "Gena Rowlands"],
    keywords: ["class differences", "365 letters", "rain kiss", "rowboat birds lake", "timeless love", "dementia"],
    movieSet: "Heartfelt Romances"
  },
  {
    title: "Eternal Sunshine of the Spotless Mind",
    description: "After a painful breakup, a quiet man undergoes a futuristic clinical procedure to completely erase all memories of his eclectic ex-girlfriend, only to regret it mid-treatment.",
    genres: ["Romance", "Sci-Fi", "Drama"],
    director: "Michel Gondry",
    cast: ["Jim Carrey", "Kate Winslet", "Kirsten Dunst", "Mark Ruffalo"],
    keywords: ["memory deletion", "clinical science", "recurrent meetings", "colored hair Clementine", "tragic romance"],
    movieSet: "Heartfelt Romances"
  },

  // SET 10: Modern Biographical Masterpieces (Needs 4)
  {
    title: "The Imitation Game",
    description: "The story of legendary British mathematician Alan Turing, who spearheaded the top-secret mission to crack the Nazi Enigma naval code during World War II, laying foundations of computer science.",
    genres: ["Biography", "Drama", "History"],
    director: "Morten Tyldum",
    cast: ["Benedict Cumberbatch", "Keira Knightley", "Matthew Goode", "Mark Strong"],
    keywords: ["enigma code cipher", "alan turing", "early computer prototype", "top secret intelligence", "war solving"],
    movieSet: "Modern Biographical Masterpieces"
  },
  {
    title: "A Beautiful Mind",
    description: "The brilliant mathematician John Nash makes a fundamental discovery in economics, only to descend into a painful, paranoid psychological battle with schizophrenia and imaginary state espionage codes.",
    genres: ["Biography", "Drama", "Mystery"],
    director: "Ron Howard",
    cast: ["Russell Crowe", "Ed Harris", "Jennifer Connelly", "Paul Bettany"],
    keywords: ["math game theory", "schizophrenia delusion", "espionage safehouse", "nobel prize pen trade", "princeton"],
    movieSet: "Modern Biographical Masterpieces"
  },
  {
    title: "The Theory of Everything",
    description: "The life of legendary astrophysicist Stephen Hawking, charting his revolutionary discoveries on black holes, his diagnosis of motor neuron disease, and his loving marriage.",
    genres: ["Biography", "Drama", "Romance"],
    director: "James Marsh",
    cast: ["Eddie Redmayne", "Felicity Jones", "Charlie Cox", "David Thewlis"],
    keywords: ["stephen hawking", "motor neuron disability", "astrophysical brief history", "cosmic singularity", "cambridge"],
    movieSet: "Modern Biographical Masterpieces"
  },
  {
    title: "The Social Network",
    description: "The rise of young Harvard programmer Mark Zuckerberg as he codifies the global social network Facebook, bringing immense wealth combined with bitter legal wars from former friends.",
    genres: ["Biography", "Drama"],
    director: "David Finley",
    cast: ["Jesse Eisenberg", "Andrew Garfield", "Justin Timberlake", "Armie Hammer"],
    keywords: ["facebook origins", "harvard hacking", "lawsuits", "betrayed cofounder", "social code algorithm"],
    movieSet: "Modern Biographical Masterpieces"
  },

  // SET 11: Rhythmic Musicals (Needs 4)
  {
    title: "A Star Is Born: Golden Chords",
    description: "A seasoned, alcoholic country-rock musician discovers and quickly falls in love with a struggling, exceptionally talented singer-songwriter, who is catapulted to pop stardom.",
    genres: ["Musical", "Drama", "Romance"],
    director: "Bradley Cooper",
    cast: ["Lady Gaga", "Bradley Cooper", "Sam Elliott", "Dave Chappelle"],
    keywords: ["shallow performance", "stardom rise", "alcohol addiction", "acoustic guitar", "tragic songwriter"],
    movieSet: "Rhythmic Musicals"
  },
  {
    title: "Bohemian Rhapsody: Live",
    description: "A foot-stomping biographical profile of Queen rock frontman Freddie Mercury, tracing their vocal harmony experiments, his internal struggles, and their legendary Live Aid stadium performance.",
    genres: ["Musical", "Drama", "Biography"],
    director: "Bryan Singer",
    cast: ["Rami Malek", "Lucy Boynton", "Gwilym Lee", "Ben Hardy"],
    keywords: ["queen rock band", "freddie mercury", "live aid concert", "harmonizing studio", "iconic stage mustaches"],
    movieSet: "Rhythmic Musicals"
  },
  {
    title: "The Greatest Showman",
    description: "An ambitious American visionary organizes a spectacular circus pageant of misunderstood outcast artists, giving birth to global show business and modern entertainment aesthetics.",
    genres: ["Musical", "Drama", "Biography"],
    director: "Michael Gracey",
    cast: ["Hugh Jackman", "Zac Efron", "Michelle Williams", "Zendaya"],
    keywords: ["circus acts", "astounding choreography", "ambition mistakes", "bearded lady singer", "stunning vocals"],
    movieSet: "Rhythmic Musicals"
  },
  {
    title: "Les Misérables: Rebellion",
    description: "In 19th-century post-revolutionary France, an escaped convict seeks redemption while being relentlessly hunted by an unyielding inspector, set against a young student uprising.",
    genres: ["Musical", "Drama", "History"],
    director: "Tom Hooper",
    cast: ["Hugh Jackman", "Russell Crowe", "Anne Hathaway", "Amanda Seyfried"],
    keywords: ["post revolutionary paris", "escaped convict redeemed", "student rebellion barricades", "relentless inspector"],
    movieSet: "Rhythmic Musicals"
  },

  // SET 12: High-Stakes Sports Dramas (Needs 5 - no original initially)
  {
    title: "Moneyball: Logic",
    description: "A cash-strapped baseball general manager deploys computer sabermetric statistical analysis to build a highly competitive roster of overlooked, dirt-cheap underdog players.",
    genres: ["Drama", "Biography", "Sports"],
    director: "Bennett Miller",
    cast: ["Brad Pitt", "Jonah Hill", "Philip Seymour Hoffman", "Chris Pratt"],
    keywords: ["oakland athletics", "sabermetrics computer data", "underdog winning streaks", "baseball market solving"],
    movieSet: "High-Stakes Sports Dramas"
  },
  {
    title: "Rush: Fire & Ice",
    description: "The thrilling, highly dangerous 1970s rivalry between calculation-driven Formula One racing legend Niki Lauda and his charismatic, playboy British competitor James Hunt.",
    genres: ["Drama", "Biography", "Sports"],
    director: "Ron Howard",
    cast: ["Chris Hemsworth", "Daniel Brühl", "Olivia Wilde", "Alexandra Maria Lara"],
    keywords: ["formula 1 racing", "motorsport rivalry", "rainy tracks disaster", "crash recovery", "monaco grand prix"],
    movieSet: "High-Stakes Sports Dramas"
  },
  {
    title: "Creed: Legacy",
    description: "The underdog son of deceased boxing champion Apollo Creed travels to Philadelphia to request aging ring master Rocky Balboa to step out of retirement to groom him for title fights.",
    genres: ["Drama", "Sports"],
    director: "Ryan Coogler",
    cast: ["Michael B. Jordan", "Sylvester Stallone", "Tessa Thompson", "Phylicia Rashad"],
    keywords: ["boxing trainer", "legacy pressure", "philadelphia gym", "title fight rounds", "cancer battle", "apollo creed"],
    movieSet: "High-Stakes Sports Dramas"
  },
  {
    title: "Ford v Ferrari: G-Force",
    description: "An eccentric American car designer and a volatile British track driver collaborate with Ford Motor Company to engineer a race car to dethrone the invincible Ferrari at Le Mans 1966.",
    genres: ["Drama", "Sports", "Biography"],
    director: "James Mangold",
    cast: ["Matt Damon", "Christian Bale", "Jon Bernthal", "Caitriona Balfe"],
    keywords: ["le mans 24 hours", "gt40 prototype", "corporate interference", "speed tachometer", "mechanical craft"],
    movieSet: "High-Stakes Sports Dramas"
  },
  {
    title: "The Blind Side",
    description: "A wealthy, compassionate southern family adopts an illiterate, homeless black teenager, fostering his absolute human potential to become an All-American college football legend.",
    genres: ["Drama", "Biography", "Sports"],
    director: "John Lee Hancock",
    cast: ["Sandra Bullock", "Tim McGraw", "Quinton Aaron", "Lily Collins"],
    keywords: ["offensive tackle", "southern family support", "athletic draft", "overcoming obstacles", "protective instincts"],
    movieSet: "High-Stakes Sports Dramas"
  },

  // SET 13: Epic Fantasy Legends (Needs 5 - no original initially)
  {
    title: "The Fellowship of the Ring",
    description: "A quiet, young Shire hobbit is tasked with a perilous, grand journey containing an ancient, corruptive golden Ring that holds the fate of Middle-earth in darkness.",
    genres: ["Fantasy", "Adventure", "Action"],
    director: "Peter Jackson",
    cast: ["Elijah Wood", "Ian McKellen", "Viggo Mortensen", "Orlando Bloom"],
    keywords: ["one ring", "middle earth hobbit", "wizard staff", "elf forest", "orcs army", "mines of moria balrog"],
    movieSet: "Epic Fantasy Legends"
  },
  {
    title: "The Two Towers",
    description: "The scattered remnants of the Fellowship split, defending the ancient kingdom of Rohan against the sorcerer Saruman's terrifying siege army of ten thousand Uruk-hai.",
    genres: ["Fantasy", "Adventure", "Action"],
    director: "Peter Jackson",
    cast: ["Elijah Wood", "Ian McKellen", "Viggo Mortensen", "Andy Serkis"],
    keywords: ["helms deep wall siege", "talking tree Ents", "my precious gollum", "rohan horse lords", "wizard rise"],
    movieSet: "Epic Fantasy Legends"
  },
  {
    title: "The Return of the King",
    description: "The grand finale: Aragorn must step up to claim the throne of Gondor to coordinate a desperate stand, while Frodo and Sam crawl deep into the fires of Mount Doom to dissolve the One Ring.",
    genres: ["Fantasy", "Adventure", "Action"],
    director: "Peter Jackson",
    cast: ["Viggo Mortensen", "Elijah Wood", "Ian McKellen", "Sean Astin"],
    keywords: ["mount doom volcano", "minas tirith towers white", "spider monster shelob", "ring destroyed", "coronation king"],
    movieSet: "Epic Fantasy Legends"
  },
  {
    title: "The Hobbit: Unexpected Quest",
    description: "A suburban, comfort-loving hobbit is swept into an epic, hilarious expedition with thirteen fierce dwarf miners to reclaim their spectacular gold-filled mountain from a massive fire dragon.",
    genres: ["Fantasy", "Adventure", "Family"],
    director: "Peter Jackson",
    cast: ["Martin Freeman", "Ian McKellen", "Richard Armitage", "Ken Stott"],
    keywords: ["gold dragon smaug", "dwarves army", "riddles in the dark room", "bag end round doors", "goblin king cave"],
    movieSet: "Epic Fantasy Legends"
  },
  {
    title: "Pan's Labyrinth: Shadows",
    description: "In 1944 Franco-fascist Spain, a lonely young girl escapes her cruel military stepfather's household by discovering an underground stone maze ruled by a bizarre, ancient faun.",
    genres: ["Fantasy", "Drama", "Horror"],
    director: "Guillermo del Toro",
    cast: ["Ivana Baquero", "Sergi López", "Maribel Verdú", "Doug Jones"],
    keywords: ["pale face eye hands monster", "mythological steps", "civil war resistance Spain", "gothic folklore maze"],
    movieSet: "Epic Fantasy Legends"
  },

  // SET 14: Enigmatic Detective Whodunits (Needs 5 - no original initially)
  {
    title: "Knives Out: Family Slay",
    description: "A southern, eccentric private detective is anonymously hired to investigate the bizarre death of an exceptionally wealthy, elderly gothic mystery book publisher at his creaky mansion.",
    genres: ["Mystery", "Comedy", "Thriller"],
    director: "Rian Johnson",
    cast: ["Daniel Craig", "Chris Evans", "Ana de Armas", "Jamie Lee Curtis"],
    keywords: ["eccentric detective", "mansion library", "dysfunctional family greed", "donut hole theory", "poisoned vial"],
    movieSet: "Enigmatic Detective Whodunits"
  },
  {
    title: "Glass Onion: Tech Clues",
    description: "Detective Benoit Blanc travels to a private Greek island luxury resort owned by a bizarre technology billionaire, who has organized an elaborate mock-murder weekend scenario.",
    genres: ["Mystery", "Comedy", "Drama"],
    director: "Rian Johnson",
    cast: ["Daniel Craig", "Edward Norton", "Janelle Monáe", "Kate Hudson"],
    keywords: ["greek private island", "carbon engine puzzle", "glass dome museum", "sabotaged friends", "clue tracking"],
    movieSet: "Enigmatic Detective Whodunits"
  },
  {
    title: "Murder on the Orient Express",
    description: "A lavish, snowy train journey through Europe transforms into a desperate puzzle when a locked-cabin passenger is murdered, prompting detective Hercule Poirot to find the culprit.",
    genres: ["Mystery", "Drama", "Crime"],
    director: "Kenneth Branagh",
    cast: ["Kenneth Branagh", "Penélope Cruz", "Willem Dafoe", "Johnny Depp"],
    keywords: ["orient express train stop", "hercule poirot mustache", "snow storm derailment", "clashing alibis"],
    movieSet: "Enigmatic Detective Whodunits"
  },
  {
    title: "Sherlock Holmes: Gears",
    description: "Sherlock Holmes and his loyal partner Dr. John Watson deploy physical chemistry, boxing, and sheer deduction to fight a dark-arts occult lord attempting to seize parliament control.",
    genres: ["Action", "Mystery", "Adventure"],
    director: "Guy Ritchie",
    cast: ["Robert Downey Jr.", "Jude Law", "Rachel McAdams", "Mark Strong"],
    keywords: ["deductive analysis speed", "victorian London streets", "steampunk laboratory", "occult conspiracy"],
    movieSet: "Enigmatic Detective Whodunits"
  },
  {
    title: "Zodiac: Letters",
    description: "An obsessive San Francisco newspaper cartoonist and an investigative reporter spend years tracking the enigmatic serial killer Zodiac, who sends coded letters to police.",
    genres: ["Mystery", "Crime", "Drama"],
    director: "David Fincher",
    cast: ["Jake Gyllenhaal", "Mark Ruffalo", "Robert Downey Jr.", "Anthony Edwards"],
    keywords: ["serial killer cipher", "newspaper archives", "obsession rabbit holes", "san francisco bay area", "fbi investigations"],
    movieSet: "Enigmatic Detective Whodunits"
  },

  // SET 15: Dark Contemporary Satire (Needs 4)
  {
    title: "The Triangle of Sadness",
    description: "A luxury yacht cruise populated by ultra-rich arms dealers, models, and business tycoons sinks after a storm, leaving the survivors stranded on an island where hierarchy reverses.",
    genres: ["Comedy", "Drama"],
    director: "Ruben Östlund",
    cast: ["Harris Dickinson", "Charlbi Dean", "Dolly de Leon", "Woody Harrelson"],
    keywords: ["fashion models", "sinking cruise ship", "island hierarchies", "toilet cleaner manager", "class satire"],
    movieSet: "Dark Contemporary Satire"
  },
  {
    title: "Don't Look Up: Comet",
    description: "Two astronomy researchers organize a massive media campaign to warn humanity about an approaching comet that will obliterate Earth, facing absurd political denial.",
    genres: ["Comedy", "Sci-Fi", "Drama"],
    director: "Adam McKay",
    cast: ["Leonardo DiCaprio", "Jennifer Lawrence", "Meryl Streep", "Jonah Hill"],
    keywords: ["planet killer comet", "political denial", "talk show media circus", "phone app oligarchs", "satire apocalypses"],
    movieSet: "Dark Contemporary Satire"
  },
  {
    title: "The Menu: Savor",
    description: "A young couple travels to an ultra-exclusive, remote island culinary restaurant where an enigmatic celebrity chef has prepared a shocking menu of high-concept surprises.",
    genres: ["Horror", "Comedy", "Thriller"],
    director: "Mark Mylod",
    cast: ["Ralph Fiennes", "Anya Taylor-Joy", "Nicholas Hoult", "Hong Chau"],
    keywords: ["exclusive kitchen menu", "sycophant food critics", "s'mores disaster", "cheeseburger order", "island isolation"],
    movieSet: "Dark Contemporary Satire"
  },
  {
    title: "American Psycho: Business",
    description: "A wealthy young New York investment banking executive maintains a polished exterior, hiding his dark nighttime descent into horrific, ego-driven serial killings and competitive business-card checks.",
    genres: ["Comedy", "Crime", "Drama"],
    director: "Mary Harron",
    cast: ["Christian Bale", "Willem Dafoe", "Jared Leto", "Chloë Sevigny"],
    keywords: ["wall street vanity", "business card comparison", "psycho raincoat axe", "phillip collins songs", "monologues"],
    movieSet: "Dark Contemporary Satire"
  },

  // SET 16: Sun-drenched Summer Ventures (Needs 4)
  {
    title: "The Beach: Secret Map",
    description: "An adventurous American student backpacking in Bangkok acquires a secret map to a hidden, paradise island beach, finding an isolated, utopian resident colony that slowly breaks down.",
    genres: ["Adventure", "Drama", "Thriller"],
    director: "Danny Boyle",
    cast: ["Leonardo DiCaprio", "Tilda Swinton", "Guillaume Canet", "Virginie Ledoyen"],
    keywords: ["hidden thailands beach", "isolated resident colony", "shark attacks", "marijuana fields", "backpacker madness"],
    movieSet: "Sun-drenched Summer Ventures"
  },
  {
    title: "Into the Wild: Odyssey",
    description: "An idealistic college graduate donates all his savings to charity and abandons his family, hiking alone to Alaska to live in a beautiful, remote vintage transit bus.",
    genres: ["Adventure", "Biography", "Drama"],
    director: "Sean Penn",
    cast: ["Emile Hirsch", "Marcia Gay Harden", "William Hurt", "Jena Malone"],
    keywords: ["alaskan wilderness", "magic bus 142", "leather tanning", "escape consumerism", "tramping hiking"],
    movieSet: "Sun-drenched Summer Ventures"
  },
  {
    title: "The Secret Life of Walter Mitty",
    description: "A corporate photograph archivist who constantly escapes his boring life through heroic daydreams embarks on a globe-spanning trek across Greenland and Iceland to locate a missing negative.",
    genres: ["Adventure", "Comedy", "Drama"],
    director: "Ben Stiller",
    cast: ["Ben Stiller", "Kristen Wiig", "Jon Daly", "Sean Penn"],
    keywords: ["skateboarding iceland roads", "greenland helicopter dive", "snow leopard photography", "life magazine photo"],
    movieSet: "Sun-drenched Summer Ventures"
  },
  {
    title: "Little Miss Sunshine",
    description: "A highly dysfunctional, eccentric family piles into a rusted yellow Volkswagen van to drive their seven-year-old daughter across America to compete in a beauty pageant.",
    genres: ["Comedy", "Drama"],
    director: "Jonathan Dayton",
    cast: ["Abigail Breslin", "Steve Carell", "Toni Collette", "Greg Kinnear", "Alan Arkin"],
    keywords: ["yellow vw microbus", "beauty pageant dance", "heroin grandpa", "mute brother flight aspirations", "hustler travel"],
    movieSet: "Sun-drenched Summer Ventures"
  },

  // SET 17: Family & Kids Adventures (Needs 4)
  {
    title: "Toy Story 4: Road Trip",
    description: "Sheriff Woody, Buzz Lightyear, and their toy companions embark on a chaotic summer road trip adventure, introducing an insecure, hand-crafted utensil toy named Forky.",
    genres: ["Animation", "Adventure", "Comedy"],
    director: "Josh Cooley",
    cast: ["Tom Hanks", "Tim Allen", "Annie Potts", "Tony Hale"],
    keywords: ["toys coming alive", "antique shop search", "forky utensil toy", "carnival games ride", "growing up goodbye"],
    movieSet: "Family & Kids Adventures"
  },
  {
    title: "Coco: Underworld Melodies",
    description: "A young Mexican boy aspiring to be a musician is mysterious swept into the dazzling, colorful Land of the Dead, embarking on a quest to locate his famous guitarist great-grandfather.",
    genres: ["Animation", "Family", "Fantasy"],
    director: "Lee Unkrich",
    cast: ["Anthony Gonzalez", "Gael García Bernal", "Benjamin Bratt", "Alanna Ubach"],
    keywords: ["day of dead festival", "guitar skeleton land", "orange marigold bridge", "alebriges animal spirits"],
    movieSet: "Family & Kids Adventures"
  },
  {
    title: "Inside Out 2: Teens",
    description: "Riley becomes a teenager, and her core emotions (Joy, Sadness, Anger, Fear, Disgust) face an unexpected corporate eviction when Anxiety, Envy, and Ennui arrive at head controls.",
    genres: ["Animation", "Adventure", "Comedy"],
    director: "Kelsey Mann",
    cast: ["Amy Poehler", "Maya Hawke", "Phyllis Smith", "Lewis Black"],
    keywords: ["teenager puberty brain", "anxiety attack loop", "imaginary friend chamber", "hockey camp matches", "emotions dashboard"],
    movieSet: "Family & Kids Adventures"
  },
  {
    title: "Ratatouille: Paris Kitchen",
    description: "A highly refined, culinary-obsessed Parisian sewer rat forms an alliance with a bumbling garbage boy to secretly cook delicious, gourmet recipes in a legendary restaurant.",
    genres: ["Animation", "Comedy", "Family"],
    director: "Brad Bird",
    cast: ["Patton Oswalt", "Ian Holm", "Lou Romano", "Brian Dennehy"],
    keywords: ["rats culinary elite", "paris restaurant kitchen", "food critic childhood flashback", "soup improvement"],
    movieSet: "Family & Kids Adventures"
  },

  // SET 18: Dazzling Space Explorations (Needs 4)
  {
    title: "Gravity: Zero-G Orbit",
    description: "A medical scientist engineer and a seasoned space commander fight to survive after their space shuttle is shredded by orbiting satellite debris during a spacewalk.",
    genres: ["Sci-Fi", "Thriller", "Drama"],
    director: "Alfonso Cuarón",
    cast: ["Sandra Bullock", "George Clooney", "Ed Harris"],
    keywords: ["satellite debris crash", "spacewalk tether", "zero gravity survival", "chinese space station", "atmospheric burn"],
    movieSet: "Dazzling Space Explorations"
  },
  {
    title: "The Martian: Survival",
    description: "An astronaut botanist is mistakenly abandoned on sterile Mars after a fierce sandstorm, forcing him to deploy his agricultural wit to grow potatoes inside a sealed habitat.",
    genres: ["Sci-Fi", "Adventure", "Drama"],
    director: "Ridley Scott",
    cast: ["Matt Damon", "Jessica Chastain", "Kristen Wiig", "Jeff Daniels"],
    keywords: ["mars greenhouse potatoes", "abandoned habitat survival", "nasa iron man pilot", "scientific problem solving"],
    movieSet: "Dazzling Space Explorations"
  },
  {
    title: "Apollo 13: Crisis",
    description: "NASA must engineer a makeshift solution on Earth to return three astronauts home safely after their moon-bound spacecraft suffers massive internal oxygen-tank explosions in orbit.",
    genres: ["History", "Drama", "Adventure"],
    director: "Ron Howard",
    cast: ["Tom Hanks", "Bill Paxton", "Kevin Bacon", "Gary Sinise"],
    keywords: ["houston we have problem", "moon orbit turnaround", "improvised filter build", "manual space re-entry"],
    movieSet: "Dazzling Space Explorations"
  },
  {
    title: "First Man: Luna Conquest",
    description: "The dangerous, grief-stricken journey of pilot Neil Armstrong from high-altitude experimental flight trials to stepping boot on the moon aboard Apollo 11.",
    genres: ["Biography", "History", "Drama"],
    director: "Damien Chazelle",
    cast: ["Ryan Gosling", "Claire Foy", "Jason Clarke", "Kyle Chandler"],
    keywords: ["neil armstrong profile", "lunar lander testing", "apollo 1 space fire Tragedy", "the giant leap moon"],
    movieSet: "Dazzling Space Explorations"
  },

  // SET 19: Retro 80s Neon Classics (Needs 5 - no original initially)
  {
    title: "Drive: Scorpion",
    description: "A quiet, mysterious Hollywood stuntman and garage mechanic who moonlights as a high-speed criminal getaway driver falls in love with his neighbor, facing mob hits.",
    genres: ["Action", "Crime", "Drama"],
    director: "Nicolas Winding Refn",
    cast: ["Ryan Gosling", "Carey Mulligan", "Bryan Cranston", "Albert Brooks"],
    keywords: ["scorpion white jacket", "synth pop soundscapes", "getaway driving chronometer", "elevator fight beatdown"],
    movieSet: "Retro 80s Neon Classics"
  },
  {
    title: "The Guest: Bulletproof",
    description: "A charming, exceptionally polite soldier arrives at the home of a fallen comrade's family, helping them resolve neighborhood problems before his dark genetic secret is uncovered.",
    genres: ["Action", "Thriller", "Horror"],
    director: "Adam Wingard",
    cast: ["Dan Stevens", "Maika Monroe", "Leland Orser", "Sheila Kelley"],
    keywords: ["military synthetic soldier", "synthwave school chase", "mansion hall of mirrors shootout", "eerie halloween setup"],
    movieSet: "Retro 80s Neon Classics"
  },
  {
    title: "Baby Driver: Playlists",
    description: "A young, music-obsessed criminal getaway driver uses specific iPod playlists to synchronize his high-speed escape routes, seeking to exit the heist syndicate.",
    genres: ["Action", "Crime", "Thriller"],
    director: "Edgar Wright",
    cast: ["Ansel Elgort", "Kevin Spacey", "Lily James", "Jon Hamm"],
    keywords: ["ipod synchronization soundtrack", "getaway car drifts red", "heist boss mastermind", "ear ringing tinnitus"],
    movieSet: "Retro 80s Neon Classics"
  },
  {
    title: "Nightcrawler: Camera feeds",
    description: "An ambitious, amoral sociopath crawls through Los Angeles night scenes, capturing gruesome police accidents and slaughter feeds to sell to a desperate local news channel.",
    genres: ["Thriller", "Crime", "Drama"],
    director: "Dan Gilroy",
    cast: ["Jake Gyllenhaal", "Rene Russo", "Riz Ahmed", "Bill Paxton"],
    keywords: ["gruesome police reporter", "camcorder footage sale", "nighttime crash hunting", "dodge challenger pursuit"],
    movieSet: "Retro 80s Neon Classics"
  },
  {
    title: "Tron: Legacy: The Grid",
    description: "The son of a legendary technology developer is sucked into a highly advanced, glowing neon digital computer grid ruled by a sinister, ageless simulator clone.",
    genres: ["Sci-Fi", "Action", "Adventure"],
    director: "Joseph Kosinski",
    cast: ["Garrett Hedlund", "Olivia Wilde", "Jeff Bridges", "Bruce Boxleitner"],
    keywords: ["daft punk soundtrack", "neon lightcycles grid", "disc wars arena", "virtual arcade machine"],
    movieSet: "Retro 80s Neon Classics"
  },

  // SET 20: Underdog Triumphs (Needs 5 - no original initially)
  {
    title: "The Shawshank Redemption",
    description: "A quiet, highly intelligent banker convicted of two life sentences for a crime he didn't commit develops a twenty-year friendship with a seasoned inmate smuggler inside a brutal prison.",
    genres: ["Drama", "Crime"],
    director: "Frank Darabont",
    cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton", "William Sadler"],
    keywords: ["shawshank prison escape", "rock hammer wall tunnel", "rain washing freedom", "ritworth library building"],
    movieSet: "Underdog Triumphs"
  },
  {
    title: "Forrest Gump: Life",
    description: "An innocent, exceptionally kind-hearted Alabama boy with a low IQ witnesses and unwittingly influences key global historical events of mid-20th-century America.",
    genres: ["Drama", "Romance", "Comedy"],
    director: "Robert Zemeckis",
    cast: ["Tom Hanks", "Robin Wright", "Gary Sinise", "Sally Field"],
    keywords: ["box of chocolates quote", "forrest running coast to coast", "vietnam war rescue", "ping pong championship"],
    movieSet: "Underdog Triumphs"
  },
  {
    title: "The Pursuit of Happyness",
    description: "An evicted, struggling single father and medical salesman takes an unpaid, hyper-competitive stockbroker internship to fight for a sustainable future for his young son.",
    genres: ["Drama", "Biography"],
    director: "Gabriele Muccino",
    cast: ["Will Smith", "Jaden Smith", "Thandiwe Newton", "Brian Howe"],
    keywords: ["homeless subway bathroom sleeping", "unpaid internship race", "rubik cube speed solution", "san francisco stockbroker"],
    movieSet: "Underdog Triumphs"
  },
  {
    title: "Green Book: Tour",
    description: "A tough, street-wise Italian-American bouncer is hired to serve as chauffeur and bodyguard to a world-class African-American classical pianist touring the racially charged 1960s Deep South.",
    genres: ["Drama", "Biography", "Comedy"],
    director: "Peter Farrelly",
    cast: ["Viggo Mortensen", "Mahershala Ali", "Linda Cardellini", "Sebastian Maniscalco"],
    keywords: ["kentucky fried chicken car", "racist segregated south travel", "classical concert grand piano", "heartfelt letter writing"],
    movieSet: "Underdog Triumphs"
  },
  {
    title: "Rocky: Balboa Rising",
    description: "An uneducated, small-time Philadelphia loan-collector fighter gets a once-in-a-lifetime, million-to-one title opportunity to go fifteen rounds against the heavyweight champion Apollo Creed.",
    genres: ["Drama", "Sports"],
    director: "John G. Avildsen",
    cast: ["Sylvester Stallone", "Talia Shire", "Burt Young", "Carl Weathers"],
    keywords: ["philadelphia art museum steps", "raw meat punching bags", "yo adrian shout", "heavyweight ring battle"],
    movieSet: "Underdog Triumphs"
  }
];

// Combine the ORIGINAL 12 and the 88 generated templates into a single solid array of exactly 100 movies!
export const getFullSeedMovies = (): Movie[] => {
  const result: Movie[] = [...ORIGINAL_12_MOVIES];

  // Map each TEMPLATES_88 to a complete Movie object
  TEMPLATES_88.forEach((t, i) => {
    const idNum = 13 + i;
    const ratingBase = parseFloat((4.0 + Math.random() * 0.9).toFixed(1));
    const rCount = Math.floor(Math.random() * 1500) + 300;
    const boxOffice = parseFloat((50.0 + Math.random() * 600).toFixed(1));
    const pop = Math.floor(Math.random() * 25) + 75; // 75-100

    const positive = Math.floor(Math.random() * 30) + 65; // 65-95
    const neutral = Math.floor(Math.random() * (100 - positive));
    const negative = 100 - positive - neutral;

    // Distribute streaming platform variations cleanly
    const defaultPlatforms = [
      { platform: "Netflix" as const, available: Math.random() > 0.4, priceTier: "Subscription" as const },
      { platform: "Prime Video" as const, available: Math.random() > 0.3, priceTier: Math.random() > 0.5 ? "Rent" as const : "Subscription" as const },
      { platform: "Disney+" as const, available: Math.random() > 0.6, priceTier: "Subscription" as const },
      { platform: "JioHotstar" as const, available: Math.random() > 0.7, priceTier: "Subscription" as const }
    ];

    // Two curated collections of 88 completely different Unsplash photo IDs
    const POSTER_PHID_COLLECTION = [
      "photo-1518709268805-4e9042af9f23", "photo-1512453979798-5ea266f8880c", "photo-1516307361132-e4d22daeb171", "photo-1493976040374-85c8e12f0c0e", "photo-1534353436294-0dbd4bdac845",
      "photo-1505118380757-91f5f5632de0", "photo-1500627869374-13cd993b1115", "photo-1513829096963-47854a0a527c", "photo-1508962914676-134849a727f0", "photo-1495567724818-a6d10ccb1bc7",
      "photo-1522071820081-009f0129c71c", "photo-1544947950-fa07a98d237f", "photo-1540575467063-178a50c2df87", "photo-1552581234-2612b75cd895", "photo-1486406146926-c627a92ad1ab",
      "photo-1480714378408-67cf0d13bc1b", "photo-1519501025264-65ba15a82390", "photo-1513694203232-719a280e022f", "photo-1505373877841-8d25f7d46678", "photo-1493612276216-ee3925520721",
      "photo-1498050108023-c5249f4df085", "photo-1531403009284-440f080d1e12", "photo-1522202176988-66273c2fd55f", "photo-1556761175-b413da4baf72", "photo-1486312338219-ce68d2c6f44d",
      "photo-1519389950473-47ba0277781c", "photo-1531538606174-0f90ff5dce83", "photo-1507238691740-187a5b1d37b8", "photo-1496171367470-9ed9a9179a14", "photo-1527474305487-b87b222841cc",
      "photo-1550745165-9bc0b252726f", "photo-1519242220831-09410926fbff", "photo-1524178232363-1fb2b075b655", "photo-1516321497487-e288fb19713f", "photo-1504270997636-07ddfbd48945",
      "photo-1523240795612-9a054b0db644", "photo-1517245386807-bb43f82c33c4", "photo-1515187029135-18ee286d815b", "photo-1531482615713-2afd69097998", "photo-1491975458591-171db0e97f2a",
      "photo-1513151233558-d860c5398176", "photo-1501183007986-d0d080b147f9", "photo-1506157786151-b8491531f063", "photo-1511379938547-c1f69419868d", "photo-1516280440614-37939bbacd6a",
      "photo-1518609878373-06d740f60d8b", "photo-1507679799987-c73779587ccf", "photo-1533174072545-7a4b6ad7a6c3", "photo-1470225620780-dba8ba36b745", "photo-1498038432885-c6f3f1b912ee",
      "photo-1434064511983-18c6dae20ed5", "photo-1518020382113-a7e8fc38eac9", "photo-1464618663641-bbdd760ae84a", "photo-1494005612480-90f5079e1d13", "photo-1519074002996-a69e7ac46a42",
      "photo-1478760329108-5c3ed9d495a0", "photo-1518199266791-5375a83190b7", "photo-1516589178581-6cd7833ae3b2", "photo-1474552226712-ac0f0961a954", "photo-1502082553048-f009c37129b9",
      "photo-1453728013993-6d66e9c9123a", "photo-1618005182384-a83a8bd57fbe", "photo-1542204111-374539527211", "photo-1559136555-9303baea8ebd", "photo-1532012197267-da84d127e765",
      "photo-1493723843671-1d655e66ac1c", "photo-1503676260728-1c00da094a0b", "photo-1509062522246-3755977927d7", "photo-1516321318423-f06f85e504b3", "photo-1526374965328-7f61d4dc18c5",
      "photo-1504384308090-c894fdcc538d", "photo-1518770660439-4636190af475", "photo-1535223289827-42f1e9919769", "photo-1515248137880-45e105b710e0", "photo-1550751827-4bd374c3f58b",
      "photo-1500530855697-b586d89ba3ee", "photo-1433832597046-4f10e10ac764", "photo-1518531933037-91b2f5f229cc", "photo-1441974231531-c6227db76b6e", "photo-1447752875215-b2761acb3c5d",
      "photo-1507525428034-b723cf961d3e", "photo-1472214222541-d510753a49fa", "photo-1518495973542-4542c06a5843", "photo-1541185933-ef5d8ed016c2", "photo-1444703686981-a3abbc4d4fe3",
      "photo-1446776811953-b23d57bd21aa", "photo-1462331940025-496dfbfc7564", "photo-1464802686167-b939a6910659"
    ];

    const BACKDROP_PHID_COLLECTION = [
      "photo-1506318137071-a8e063b4bec0", "photo-1465101162946-4377e57745c3", "photo-1454789548928-9efd52dc4031", "photo-1475274047050-1d0c0975c63e", "photo-1470229722913-7c0e2dbbafd3",
      "photo-1516223725307-6f76b9ec8742", "photo-1503095391755-141d8e93557a", "photo-1459749411175-04bf5292ceea", "photo-1501386761578-eac5c94b800a", "photo-1511671782779-c97d3d27a1d4",
      "photo-1473448912268-2022ce9509d8", "photo-1502082553048-f009c37129b9", "photo-1481833761820-0509d3217039", "photo-1435527173128-983b500a1b40", "photo-1519074002996-a69e7ac46a42",
      "photo-1509114397022-ed747cca3f65", "photo-1504198453319-5ce911bafcde", "photo-1542838132-92c53300491e", "photo-1517694712202-14dd9538aa97", "photo-1461896836934-ffe607ba8211",
      "photo-1517649763962-0c623066013b", "photo-1508098682722-e99c43a406b2", "photo-1483728642387-6c3bdd6c93e5", "photo-1519681393784-d120267933ba", "photo-1454496522488-7a8e488e8606",
      "photo-1464822759023-fed622ff2c3b", "photo-1522202176988-66273c2fd55f", "photo-1556761175-b413da4baf72", "photo-1486312338219-ce68d2c6f44d", "photo-1519389950473-47ba0277781c",
      "photo-1531538606174-0f90ff5dce83", "photo-1507238691740-187a5b1d37b8", "photo-1496171367470-9ed9a9179a14", "photo-1527474305487-b87b222841cc", "photo-1550745165-9bc0b252726f",
      "photo-1519242220831-09410926fbff", "photo-1524178232363-1fb2b075b655", "photo-1516321497487-e288fb19713f", "photo-1504270997636-07ddfbd48945", "photo-1523240795612-9a054b0db644",
      "photo-1501504905252-473c47e087f8", "photo-1517048676732-d65bc937f952", "photo-1513542789411-b6a5d4f31634", "photo-1526256262350-7ab7be7d1b40", "photo-1485686531765-ba63b07845a7",
      "photo-1471960666630-9355d6fc5d20", "photo-1501386761578-eac5c94b800a", "photo-1514306191717-452ec28c7814", "photo-1520111007886-f40c74ce9e78", "photo-1465847899084-d164df4dedc6",
      "photo-1516110833967-0b5716ca1387", "photo-1515248137880-45e105b710e0", "photo-1533928298208-27ff66555d8d", "photo-1478147427282-58a87a120781", "photo-1555680202-c86f0e12f022",
      "photo-1493612276216-ee3925520721", "photo-1520523839897-bd0b52f945a0", "photo-1505373877841-8d25f7d46678", "photo-1533174072545-7a4b6ad7a6c3", "photo-1513694203232-719a280e022f",
      "photo-1544947950-fa07a98d237f", "photo-1506157786151-b8491531f063", "photo-1511379938547-c1f69419868d", "photo-1516280440614-37939bbacd6a", "photo-1518609878373-06d740f60d8b",
      "photo-1507679799987-c73779587ccf", "photo-1498038432885-c6f3f1b912ee", "photo-1540575467063-178a50c2df87", "photo-1559136555-9303baea8ebd", "photo-1532012197267-da84d127e765",
      "photo-1493723843671-1d655e66ac1c", "photo-1503676260728-1c00da094a0b", "photo-1509062522246-3755977927d7", "photo-1516321497487-e288fb19713f", "photo-1504270997636-07ddfbd48945",
      "photo-1523240795612-9a054b0db644", "photo-1517245386807-bb43f82c33c4", "photo-1515187029135-18ee286d815b", "photo-1531482615713-2afd69097998", "photo-1491975458591-171db0e97f2a",
      "photo-1513151233558-d860c5398176", "photo-1501183007986-d0d080b147f9", "photo-1556761175-b413da4baf72", "photo-1486312338219-ce68d2c6f44d", "photo-1519389950473-47ba0277781c",
      "photo-1531538606174-0f90ff5dce83", "photo-1507238691740-187a5b1d37b8", "photo-1496171367470-9ed9a9179a14"
    ];

    const posterPhid = POSTER_PHID_COLLECTION[i % POSTER_PHID_COLLECTION.length];
    const backdropPhid = BACKDROP_PHID_COLLECTION[i % BACKDROP_PHID_COLLECTION.length];

    const posterImg = `https://images.unsplash.com/${posterPhid}?w=400&auto=format&fit=crop&q=80`;
    const backdropImg = `https://images.unsplash.com/${backdropPhid}?w=1200&auto=format&fit=crop&q=80`;

    result.push({
      id: idNum.toString(),
      title: t.title || "Untitled Film",
      description: t.description || "Inspirational cinematic experience.",
      poster: posterImg,
      backdrop: backdropImg,
      trailerUrl: "https://www.youtube.com/watch?v=shW9i6k8cB0",
      releaseYear: Math.floor(Math.random() * 26) + 2000, // Year 2000-2026
      language: "English",
      director: t.director || "Auteur Director",
      cast: t.cast || ["Stellar Actor I", "Stellar Actor II"],
      genres: t.genres || ["Drama"],
      keywords: t.keywords || ["compelling", "cinephile"],
      averageRating: ratingBase,
      ratingCount: rCount,
      boxOfficePotential: boxOffice,
      popularityScore: pop,
      streamingPlatforms: defaultPlatforms,
      sentiment: { positive, neutral, negative },
      movieSet: t.movieSet
    });
  });

  return result;
};

// Organize full seed movies into 20 different movie sets
// This returns a collection map of Set Name -> exactly 20 different movies representing that set!
// To achieve this, each Movie Set will contain:
// 1. Its 5 "native" movies (defined above)
// 2. Plus 15 other movies from other sets that match either the genre, keywords, director or general theme.
// This guarantees that ANY of the 20 sets contains exactly 20 DIFFERENT high-fidelity movies, populating the sets fully!
export const getMovieSetsMap = (allMovies: Movie[]): Record<string, Movie[]> => {
  const map: Record<string, Movie[]> = {};

  MOVIE_SETS_NAMES.forEach((setName) => {
    // 1. Get native members first
    const natives = allMovies.filter((m) => m.movieSet === setName);
    const nativeIds = new Set(natives.map((m) => m.id));

    // 2. Find rest of movies to fill to exactly 20. 
    // Sort them by suitability (common genres, keywords, or random)
    const candidates = allMovies
      .filter((m) => !nativeIds.has(m.id))
      .map((m) => {
        let suitabilityScore = 0;
        // Check genres match
        natives.forEach((nat) => {
          nat.genres.forEach((g) => {
            if (m.genres.includes(g)) suitabilityScore += 10;
          });
          nat.keywords.forEach((k) => {
            if (m.keywords.includes(k)) suitabilityScore += 5;
          });
          if (m.director === nat.director) suitabilityScore += 20;
        });
        return { movie: m, score: suitabilityScore };
      })
      .sort((a, b) => b.score - a.score);

    // Take the top 15 candidates
    const activeCandidates = candidates.slice(0, 15).map((c) => c.movie);

    // Merge to form exactly 20 distinct movies
    map[setName] = [...natives, ...activeCandidates].slice(0, 20);
  });

  return map;
};
