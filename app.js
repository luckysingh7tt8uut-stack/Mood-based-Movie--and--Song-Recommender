/* ==========================================
   VibePick — Data & Application Logic
   ========================================== */

const MOODS = [
  { id: 'all', label: 'All Moods', emoji: '🌟' },
  { id: 'happy', label: 'Happy', emoji: '😄' },
  { id: 'funny', label: 'Funny', emoji: '😂' },
  { id: 'heartbreaking', label: 'Heartbreaking', emoji: '💔' },
  { id: 'sad', label: 'Sad', emoji: '🌧️' },
  { id: 'action', label: 'Action', emoji: '💥' },
  { id: 'adventure', label: 'Adventure', emoji: '🗺️' },
  { id: 'thriller', label: 'Thriller', emoji: '😱' },
  { id: 'scifi', label: 'Sci-Fi', emoji: '🚀' },
  { id: 'chill', label: 'Chill', emoji: '😌' },
  { id: 'hype', label: 'Hype', emoji: '🔥' },
  { id: 'romantic', label: 'Romantic', emoji: '💖' },
  { id: 'motivated', label: 'Motivated', emoji: '💪' },
  { id: 'latenight', label: 'Late Night', emoji: '🌙' },
  { id: 'nostalgic', label: 'Nostalgic', emoji: '🕰️' },
  { id: 'family', label: 'Family', emoji: '👨‍👩‍👧' },
  { id: 'stressed', label: 'Stressed', emoji: '🌿' }
];

const RECOMMENDATIONS = [
  // === MOVIES: HAPPY ===
  {
    id: 'm1', type: 'movie', title: 'Zindagi Na Milegi Dobara', creator: 'Zoya Akhtar',
    year: '2011', language: 'Hindi', rating: '8.2', emoji: '🚗',
    moods: ['happy', 'chill', 'motivated'],
    tags: ['Road Trip', 'Friendship', 'Feel-Good'],
    desc: 'Three friends, a Spain road trip, skydiving, and pure life-refreshing energy.',
    gradient: 'linear-gradient(135deg, #f59e0b, #ea580c)'
  },
  {
    id: 'm2', type: 'movie', title: '3 Idiots', creator: 'Rajkumar Hirani',
    year: '2009', language: 'Hindi', rating: '8.4', emoji: '🎓',
    moods: ['happy', 'motivated'],
    tags: ['Comedy', 'College', 'Classic'],
    desc: 'All is well! Laugh-out-loud humor mixed with an unforgettable message about chasing passion.',
    gradient: 'linear-gradient(135deg, #facc15, #f97316)'
  },
  {
    id: 'm3', type: 'movie', title: 'The Secret Life of Walter Mitty', creator: 'Ben Stiller',
    year: '2013', language: 'English', rating: '7.3', emoji: '🏔️',
    moods: ['happy', 'motivated', 'chill'],
    tags: ['Adventure', 'Visuals', 'Inspiring'],
    desc: 'A daydreamer steps out of his comfort zone for a breathtaking real-world adventure.',
    gradient: 'linear-gradient(135deg, #38bdf8, #facc15)'
  },
  {
    id: 'm4', type: 'movie', title: 'Chhichhore', creator: 'Nitesh Tiwari',
    year: '2019', language: 'Hindi', rating: '8.3', emoji: '🏆',
    moods: ['happy', 'motivated'],
    tags: ['Hostel', 'Comedy', 'Heartwarming'],
    desc: 'Nostalgic hostel chaos and a comforting reminder that effort matters more than results.',
    gradient: 'linear-gradient(135deg, #fb923c, #f43f5e)'
  },
  {
    id: 'm5', type: 'movie', title: 'The Grand Budapest Hotel', creator: 'Wes Anderson',
    year: '2014', language: 'English', rating: '8.1', emoji: '🏨',
    moods: ['happy', 'chill'],
    tags: ['Quirky', 'Comedy', 'Aesthetic'],
    desc: 'Pastel visuals, snappy wit, and a delightfully chaotic mystery caper.',
    gradient: 'linear-gradient(135deg, #f472b6, #fb923c)'
  },

  // === MOVIES: SAD / EMOTIONAL ===
  {
    id: 'm6', type: 'movie', title: 'Taare Zameen Par', creator: 'Aamir Khan',
    year: '2007', language: 'Hindi', rating: '8.3', emoji: '🎨',
    moods: ['sad', 'motivated'],
    tags: ['Emotional', 'Drama', 'Healing'],
    desc: 'A deeply touching story that hits straight in the feels and leaves you hopeful.',
    gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)'
  },
  {
    id: 'm7', type: 'movie', title: 'Tamasha', creator: 'Imtiaz Ali',
    year: '2015', language: 'Hindi', rating: '7.4', emoji: '🎭',
    moods: ['sad', 'latenight', 'romantic'],
    tags: ['Soulful', 'Self-Discovery', 'Drama'],
    desc: 'For the days when you feel stuck in routine and want to rediscover yourself.',
    gradient: 'linear-gradient(135deg, #4f46e5, #9333ea)'
  },
  {
    id: 'm8', type: 'movie', title: 'Good Will Hunting', creator: 'Gus Van Sant',
    year: '1997', language: 'English', rating: '8.3', emoji: '📚',
    moods: ['sad', 'motivated', 'latenight'],
    tags: ['Drama', 'Deep', 'Classic'],
    desc: 'A brilliant young janitor and a compassionate therapist navigate pain, trust, and potential.',
    gradient: 'linear-gradient(135deg, #2563eb, #0f172a)'
  },
  {
    id: 'm9', type: 'movie', title: 'The Pursuit of Happyness', creator: 'Gabriele Muccino',
    year: '2006', language: 'English', rating: '8.0', emoji: '🌧️',
    moods: ['sad', 'motivated'],
    tags: ['True Story', 'Emotional', 'Hope'],
    desc: 'Heavy tears followed by one of cinema’s most satisfying comeback endings.',
    gradient: 'linear-gradient(135deg, #60a5fa, #3b82f6)'
  },

  // === MOVIES: CHILL / STRESSED ===
  {
    id: 'm10', type: 'movie', title: 'Yeh Jawaani Hai Deewani', creator: 'Ayan Mukerji',
    year: '2013', language: 'Hindi', rating: '7.2', emoji: '🎒',
    moods: ['chill', 'happy', 'romantic'],
    tags: ['Travel', 'Youth', 'Comfort'],
    desc: 'Manali snow, wedding beats, and timeless comfort-watch vibes.',
    gradient: 'linear-gradient(135deg, #14b8a6, #38bdf8)'
  },
  {
    id: 'm11', type: 'movie', title: 'Dear Zindagi', creator: 'Gauri Shinde',
    year: '2016', language: 'Hindi', rating: '7.4', emoji: '🚴',
    moods: ['stressed', 'chill', 'sad'],
    tags: ['Mental Health', 'Calm', 'Comfort'],
    desc: 'Gentle Goa conversations about life, overthinking, and letting go of perfection.',
    gradient: 'linear-gradient(135deg, #34d399, #2dd4bf)'
  },
  {
    id: 'm12', type: 'movie', title: 'Qarib Qarib Singlle', creator: 'Tanuja Chandra',
    year: '2017', language: 'Hindi', rating: '7.2', emoji: '☕',
    moods: ['stressed', 'chill', 'romantic'],
    tags: ['Light', 'Road Trip', 'Witty'],
    desc: 'Low-stress, warm, and funny journey with Irrfan Khan at his charming best.',
    gradient: 'linear-gradient(135deg, #10b981, #06b6d4)'
  },
  {
    id: 'm13', type: 'movie', title: 'Chef', creator: 'Jon Favreau',
    year: '2014', language: 'English', rating: '7.3', emoji: '🌮',
    moods: ['stressed', 'chill', 'happy'],
    tags: ['Food', 'Zero Drama', 'Feel-Good'],
    desc: 'Sizzling food, upbeat music, and a stress-free food truck trip across America.',
    gradient: 'linear-gradient(135deg, #22c55e, #eab308)'
  },
  {
    id: 'm14', type: 'movie', title: 'My Neighbor Totoro', creator: 'Hayao Miyazaki',
    year: '1988', language: 'English', rating: '8.1', emoji: '🌳',
    moods: ['stressed', 'chill'],
    tags: ['Ghibli', 'Peaceful', 'Animated'],
    desc: 'Pure visual therapy — gentle rain, forest spirits, and soothing nostalgia.',
    gradient: 'linear-gradient(135deg, #4ade80, #60a5fa)'
  },

  // === MOVIES: HYPE / ACTION ===
  {
    id: 'm15', type: 'movie', title: 'Spider-Man: Across the Spider-Verse', creator: 'Joaquim Dos Santos',
    year: '2023', language: 'English', rating: '8.5', emoji: '🕷️',
    moods: ['hype', 'happy'],
    tags: ['Animation', 'Action', 'Soundtrack'],
    desc: 'Electrifying art, jaw-dropping action sequences, and an absolute banger soundtrack.',
    gradient: 'linear-gradient(135deg, #f43f5e, #6366f1)'
  },
  {
    id: 'm16', type: 'movie', title: 'RRR', creator: 'S. S. Rajamouli',
    year: '2022', language: 'Hindi', rating: '7.8', emoji: '⚡',
    moods: ['hype', 'motivated'],
    tags: ['Mass', 'Action', 'Epic'],
    desc: 'Peak adrenaline, friendship, goosebumps, and larger-than-life spectacle.',
    gradient: 'linear-gradient(135deg, #ef4444, #f97316)'
  },
  {
    id: 'm17', type: 'movie', title: 'Ford v Ferrari', creator: 'James Mangold',
    year: '2019', language: 'English', rating: '8.1', emoji: '🏎️',
    moods: ['hype', 'motivated'],
    tags: ['Racing', 'Drama', 'True Story'],
    desc: 'Roaring engines, high-stakes Le Mans racing, and relentless passion.',
    gradient: 'linear-gradient(135deg, #dc2626, #f59e0b)'
  },
  {
    id: 'm18', type: 'movie', title: 'URI: The Surgical Strike', creator: 'Aditya Dhar',
    year: '2019', language: 'Hindi', rating: '8.2', emoji: '🫡',
    moods: ['hype', 'motivated'],
    tags: ['Action', 'Thriller', 'Josh'],
    desc: 'High-josh tactical thriller that keeps your energy maxed from start to finish.',
    gradient: 'linear-gradient(135deg, #e11d48, #fb923c)'
  },

  // === MOVIES: ROMANTIC ===
  {
    id: 'm19', type: 'movie', title: 'Jab We Met', creator: 'Imtiaz Ali',
    year: '2007', language: 'Hindi', rating: '7.9', emoji: '🚂',
    moods: ['romantic', 'happy'],
    tags: ['Rom-Com', 'Classic', 'Comfort'],
    desc: 'A spontaneous train ride turns into Bollywood’s most lovable romance.',
    gradient: 'linear-gradient(135deg, #ec4899, #f43f5e)'
  },
  {
    id: 'm20', type: 'movie', title: 'La La Land', creator: 'Damien Chazelle',
    year: '2016', language: 'English', rating: '8.0', emoji: '🎹',
    moods: ['romantic', 'sad', 'latenight'],
    tags: ['Musical', 'Dreamy', 'Aesthetic'],
    desc: 'Jazz, twilight Los Angeles skies, big dreams, and bittersweet love.',
    gradient: 'linear-gradient(135deg, #c084fc, #f472b6)'
  },
  {
    id: 'm21', type: 'movie', title: 'Sita Ramam', creator: 'Hanu Raghavapudi',
    year: '2022', language: 'Hindi', rating: '8.5', emoji: '💌',
    moods: ['romantic', 'sad'],
    tags: ['Poetic', 'Vintage', 'Soulful'],
    desc: 'Timeless love letters, breathtaking music, and old-school romance.',
    gradient: 'linear-gradient(135deg, #f472b6, #a855f7)'
  },

  // === MOVIES: LATE NIGHT / MOTIVATED ===
  {
    id: 'm22', type: 'movie', title: 'Interstellar', creator: 'Christopher Nolan',
    year: '2014', language: 'English', rating: '8.7', emoji: '🌌',
    moods: ['latenight', 'motivated'],
    tags: ['Sci-Fi', 'Mind-Bending', 'Epic'],
    desc: 'Space, time dilation, Hans Zimmer’s organ score — peak 2 AM cinema.',
    gradient: 'linear-gradient(135deg, #6366f1, #0ea5e9)'
  },
  {
    id: 'm23', type: 'movie', title: 'Blade Runner 2049', creator: 'Denis Villeneuve',
    year: '2017', language: 'English', rating: '8.0', emoji: '🌃',
    moods: ['latenight', 'chill'],
    tags: ['Cyberpunk', 'Neon', 'Atmospheric'],
    desc: 'Hypnotic neon visuals and deep synth atmosphere built for midnight watching.',
    gradient: 'linear-gradient(135deg, #7c3aed, #ec4899)'
  },
  {
    id: 'm24', type: 'movie', title: '12th Fail', creator: 'Vidhu Vinod Chopra',
    year: '2023', language: 'Hindi', rating: '8.8', emoji: '🔥',
    moods: ['motivated', 'sad'],
    tags: ['Restart', 'True Story', 'Inspiring'],
    desc: 'Raw grit, relentless effort, and the ultimate reminder to never give up.',
    gradient: 'linear-gradient(135deg, #22c55e, #06b6d4)'
  },
  {
    id: 'm25', type: 'movie', title: 'Lakshya', creator: 'Farhan Akhtar',
    year: '2004', language: 'Hindi', rating: '7.8', emoji: '🎯',
    moods: ['motivated'],
    tags: ['Purpose', 'Army', 'Growth'],
    desc: 'From clueless to unstoppable — a classic story of finding your direction.',
    gradient: 'linear-gradient(135deg, #10b981, #3b82f6)'
  },

  // === MOVIES: NEW HOLLYWOOD (2024–2025) ===
  {
    id: 'm26', type: 'movie', title: 'Dune: Part Two', creator: 'Denis Villeneuve',
    year: '2024', language: 'English', rating: '8.5', emoji: '🏜️',
    moods: ['hype', 'latenight', 'motivated'],
    tags: ['Hollywood', 'Sci-Fi', 'Epic'],
    desc: 'Monumental desert warfare, thunderous Hans Zimmer score, and peak big-screen spectacle.',
    gradient: 'linear-gradient(135deg, #d97706, #78350f)'
  },
  {
    id: 'm27', type: 'movie', title: 'Deadpool & Wolverine', creator: 'Shawn Levy',
    year: '2024', language: 'English', rating: '7.6', emoji: '⚔️',
    moods: ['hype', 'happy'],
    tags: ['Hollywood', 'Marvel', 'Comedy'],
    desc: 'Non-stop jokes, wild multiverse cameos, and explosive buddy-action chaos.',
    gradient: 'linear-gradient(135deg, #dc2626, #facc15)'
  },
  {
    id: 'm28', type: 'movie', title: 'Inside Out 2', creator: 'Kelsey Mann',
    year: '2024', language: 'English', rating: '7.6', emoji: '🧠',
    moods: ['happy', 'sad', 'chill', 'stressed'],
    tags: ['Hollywood', 'Animation', 'Feel-Good'],
    desc: 'Smart, funny, and deeply comforting take on anxiety, growing up, and emotions.',
    gradient: 'linear-gradient(135deg, #fb923c, #a855f7)'
  },
  {
    id: 'm29', type: 'movie', title: 'The Wild Robot', creator: 'Chris Sanders',
    year: '2024', language: 'English', rating: '8.2', emoji: '🤖',
    moods: ['happy', 'sad', 'chill', 'stressed'],
    tags: ['Hollywood', 'Animation', 'Heartwarming'],
    desc: 'A stranded robot learns kindness in the wild — visually stunning and deeply moving.',
    gradient: 'linear-gradient(135deg, #22c55e, #0ea5e9)'
  },
  {
    id: 'm30', type: 'movie', title: 'Gladiator II', creator: 'Ridley Scott',
    year: '2024', language: 'English', rating: '6.6', emoji: '🛡️',
    moods: ['hype', 'motivated'],
    tags: ['Hollywood', 'Action', 'Epic'],
    desc: 'Grand Colosseum battles, revenge, and sweeping Roman drama.',
    gradient: 'linear-gradient(135deg, #b45309, #991b1b)'
  },
  {
    id: 'm31', type: 'movie', title: 'Furiosa: A Mad Max Saga', creator: 'George Miller',
    year: '2024', language: 'English', rating: '7.5', emoji: '🔥',
    moods: ['hype', 'latenight'],
    tags: ['Hollywood', 'Action', 'Wasteland'],
    desc: 'High-octane desert chases and ferocious visual storytelling from start to finish.',
    gradient: 'linear-gradient(135deg, #ea580c, #1f2937)'
  },
  {
    id: 'm32', type: 'movie', title: 'The Fall Guy', creator: 'David Leitch',
    year: '2024', language: 'English', rating: '6.9', emoji: '🎬',
    moods: ['happy', 'hype', 'romantic'],
    tags: ['Hollywood', 'Action-Comedy', 'Fun'],
    desc: 'Stylish stunts, effortless chemistry, and pure popcorn entertainment.',
    gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)'
  },
  {
    id: 'm33', type: 'movie', title: 'Challengers', creator: 'Luca Guadagnino',
    year: '2024', language: 'English', rating: '7.1', emoji: '🎾',
    moods: ['hype', 'romantic', 'latenight'],
    tags: ['Hollywood', 'Sports', 'Drama'],
    desc: 'Electric tennis rallies, tangled romance, and a pulsing synth soundtrack.',
    gradient: 'linear-gradient(135deg, #84cc16, #0f172a)'
  },
  {
    id: 'm34', type: 'movie', title: 'Anora', creator: 'Sean Baker',
    year: '2024', language: 'English', rating: '7.5', emoji: '💎',
    moods: ['romantic', 'sad', 'latenight'],
    tags: ['Hollywood', 'Drama', 'Oscar Winner'],
    desc: 'Wildly energetic Cinderella story that turns razor-sharp, funny, and bittersweet.',
    gradient: 'linear-gradient(135deg, #ec4899, #6366f1)'
  },
  {
    id: 'm35', type: 'movie', title: 'Wicked', creator: 'Jon M. Chu',
    year: '2024', language: 'English', rating: '7.5', emoji: '💚',
    moods: ['happy', 'motivated', 'chill'],
    tags: ['Hollywood', 'Musical', 'Fantasy'],
    desc: 'Dazzling Emerald City spectacle, powerhouse vocals, and unforgettable friendship.',
    gradient: 'linear-gradient(135deg, #10b981, #ec4899)'
  },
  {
    id: 'm36', type: 'movie', title: 'F1', creator: 'Joseph Kosinski',
    year: '2025', language: 'English', rating: '7.8', emoji: '🏎️',
    moods: ['hype', 'motivated'],
    tags: ['Hollywood', 'Racing', 'New'],
    desc: 'Blistering Formula 1 realism, roaring engines, and veteran comeback grit.',
    gradient: 'linear-gradient(135deg, #dc2626, #334155)'
  },
  {
    id: 'm37', type: 'movie', title: 'Mission: Impossible – The Final Reckoning', creator: 'Christopher McQuarrie',
    year: '2025', language: 'English', rating: '7.4', emoji: '🕶️',
    moods: ['hype', 'latenight'],
    tags: ['Hollywood', 'Spy', 'Action'],
    desc: 'Gravity-defying practical stunts and global high-stakes espionage thrill.',
    gradient: 'linear-gradient(135deg, #0ea5e9, #1e293b)'
  },
  {
    id: 'm38', type: 'movie', title: 'Sinners', creator: 'Ryan Coogler',
    year: '2025', language: 'English', rating: '7.8', emoji: '🎸',
    moods: ['hype', 'latenight'],
    tags: ['Hollywood', 'Thriller', 'Music'],
    desc: 'Blues-soaked supernatural thriller with style, tension, and killer atmosphere.',
    gradient: 'linear-gradient(135deg, #7c2d12, #4c1d95)'
  },
  {
    id: 'm39', type: 'movie', title: 'Superman', creator: 'James Gunn',
    year: '2025', language: 'English', rating: '7.3', emoji: '🦸',
    moods: ['hype', 'happy', 'motivated'],
    tags: ['Hollywood', 'Superhero', 'New'],
    desc: 'Bright, hopeful, action-packed restart for cinema’s original superhero.',
    gradient: 'linear-gradient(135deg, #2563eb, #dc2626)'
  },
  {
    id: 'm40', type: 'movie', title: 'Mickey 17', creator: 'Bong Joon-ho',
    year: '2025', language: 'English', rating: '7.0', emoji: '🪐',
    moods: ['latenight', 'chill', 'happy'],
    tags: ['Hollywood', 'Sci-Fi', 'Dark Comedy'],
    desc: 'Quirky, sharp sci-fi satire about clones, survival, and corporate absurdities.',
    gradient: 'linear-gradient(135deg, #6366f1, #06b6d4)'
  },
  {
    id: 'm41', type: 'movie', title: 'Thunderbolts*', creator: 'Jake Schreier',
    year: '2025', language: 'English', rating: '7.3', emoji: '⚡',
    moods: ['hype', 'sad', 'motivated'],
    tags: ['Hollywood', 'Marvel', 'Action'],
    desc: 'A gritty squad of misfits forced to face their past and fight as one.',
    gradient: 'linear-gradient(135deg, #475569, #f59e0b)'
  },
  {
    id: 'm42', type: 'movie', title: 'How to Train Your Dragon', creator: 'Dean DeBlois',
    year: '2025', language: 'English', rating: '7.9', emoji: '🐉',
    moods: ['happy', 'chill', 'motivated'],
    tags: ['Hollywood', 'Adventure', 'Fantasy'],
    desc: 'Soaring live-action flight sequences and the timeless bond between Hiccup and Toothless.',
    gradient: 'linear-gradient(135deg, #0d9488, #f59e0b)'
  },

  // === MOVIES: HOLLYWOOD ALL-TIME FAVORITES ===
  {
    id: 'm43', type: 'movie', title: 'Oppenheimer', creator: 'Christopher Nolan',
    year: '2023', language: 'English', rating: '8.3', emoji: '💥',
    moods: ['latenight', 'motivated', 'sad'],
    tags: ['Hollywood', 'Biopic', 'Oscar Winner'],
    desc: 'Relentless tension, haunting score, and towering drama about science and consequence.',
    gradient: 'linear-gradient(135deg, #f97316, #1c1917)'
  },
  {
    id: 'm44', type: 'movie', title: 'Inception', creator: 'Christopher Nolan',
    year: '2010', language: 'English', rating: '8.8', emoji: '🌀',
    moods: ['latenight', 'hype', 'motivated'],
    tags: ['Hollywood', 'Sci-Fi', 'Mind-Bending'],
    desc: 'Heists inside dreams, bending cities, and one of cinema’s most iconic concepts.',
    gradient: 'linear-gradient(135deg, #1d4ed8, #0f172a)'
  },
  {
    id: 'm45', type: 'movie', title: 'The Dark Knight', creator: 'Christopher Nolan',
    year: '2008', language: 'English', rating: '9.0', emoji: '🦇',
    moods: ['hype', 'latenight'],
    tags: ['Hollywood', 'Action', 'Masterpiece'],
    desc: 'Peak superhero crime thriller powered by Heath Ledger’s legendary Joker.',
    gradient: 'linear-gradient(135deg, #334155, #090d16)'
  },
  {
    id: 'm46', type: 'movie', title: 'The Shawshank Redemption', creator: 'Frank Darabont',
    year: '1994', language: 'English', rating: '9.3', emoji: '🕊️',
    moods: ['sad', 'motivated', 'chill'],
    tags: ['Hollywood', 'Classic', 'Hope'],
    desc: 'Hope is a good thing — the timeless story of friendship, patience, and freedom.',
    gradient: 'linear-gradient(135deg, #3b82f6, #1e293b)'
  },
  {
    id: 'm47', type: 'movie', title: 'Forrest Gump', creator: 'Robert Zemeckis',
    year: '1994', language: 'English', rating: '8.8', emoji: '🪶',
    moods: ['happy', 'sad', 'chill'],
    tags: ['Hollywood', 'Classic', 'Heartwarming'],
    desc: 'Life is like a box of chocolates — tender, funny, and endlessly rewatchable.',
    gradient: 'linear-gradient(135deg, #38bdf8, #84cc16)'
  },
  {
    id: 'm48', type: 'movie', title: 'Avengers: Endgame', creator: 'Russo Brothers',
    year: '2019', language: 'English', rating: '8.4', emoji: '🧤',
    moods: ['hype', 'sad', 'motivated'],
    tags: ['Hollywood', 'Marvel', 'Epic'],
    desc: 'The unforgettable culmination of a decade of heroes, sacrifice, and pure goosebumps.',
    gradient: 'linear-gradient(135deg, #7c3aed, #dc2626)'
  },
  {
    id: 'm49', type: 'movie', title: 'Top Gun: Maverick', creator: 'Joseph Kosinski',
    year: '2022', language: 'English', rating: '8.2', emoji: '✈️',
    moods: ['hype', 'motivated', 'happy'],
    tags: ['Hollywood', 'Action', 'Blockbuster'],
    desc: 'Real fighter-jet adrenaline and old-school movie magic built to thrill.',
    gradient: 'linear-gradient(135deg, #0284c7, #f59e0b)'
  },
  {
    id: 'm50', type: 'movie', title: 'John Wick: Chapter 4', creator: 'Chad Stahelski',
    year: '2023', language: 'English', rating: '7.6', emoji: '🔫',
    moods: ['hype', 'latenight'],
    tags: ['Hollywood', 'Action', 'Neon'],
    desc: 'Breathless choreography, neon-lit cities, and non-stop kinetic action.',
    gradient: 'linear-gradient(135deg, #e11d48, #1e1b4b)'
  },
  {
    id: 'm51', type: 'movie', title: 'The Martian', creator: 'Ridley Scott',
    year: '2015', language: 'English', rating: '8.0', emoji: '🚀',
    moods: ['motivated', 'chill', 'happy'],
    tags: ['Hollywood', 'Sci-Fi', 'Smart'],
    desc: 'Witty, optimistic survival story about science, grit, and refusing to quit.',
    gradient: 'linear-gradient(135deg, #ea580c, #451a03)'
  },
  {
    id: 'm52', type: 'movie', title: 'Whiplash', creator: 'Damien Chazelle',
    year: '2014', language: 'English', rating: '8.5', emoji: '🥁',
    moods: ['motivated', 'hype', 'latenight'],
    tags: ['Hollywood', 'Music', 'Intense'],
    desc: 'Razor-sharp drums and obsessive ambition that keeps your pulse racing.',
    gradient: 'linear-gradient(135deg, #eab308, #18181b)'
  },
  {
    id: 'm53', type: 'movie', title: 'About Time', creator: 'Richard Curtis',
    year: '2013', language: 'English', rating: '7.8', emoji: '⏳',
    moods: ['romantic', 'happy', 'chill', 'sad'],
    tags: ['Hollywood', 'Rom-Com', 'Comfort'],
    desc: 'A gentle time-travel romance that reminds you to love every ordinary day.',
    gradient: 'linear-gradient(135deg, #f472b6, #38bdf8)'
  },
  {
    id: 'm54', type: 'movie', title: 'The Notebook', creator: 'Nick Cassavetes',
    year: '2004', language: 'English', rating: '7.8', emoji: '🌧️',
    moods: ['romantic', 'sad'],
    tags: ['Hollywood', 'Romance', 'Classic'],
    desc: 'Iconic rain-soaked passion and a love story that spans a lifetime.',
    gradient: 'linear-gradient(135deg, #ec4899, #60a5fa)'
  },
  {
    id: 'm55', type: 'movie', title: 'Knives Out', creator: 'Rian Johnson',
    year: '2019', language: 'English', rating: '7.9', emoji: '🔪',
    moods: ['chill', 'happy', 'latenight'],
    tags: ['Hollywood', 'Mystery', 'Comedy'],
    desc: 'Cozy, clever whodunit packed with twists, sweaters, and sharp humor.',
    gradient: 'linear-gradient(135deg, #b45309, #0f766e)'
  },
  {
    id: 'm56', type: 'movie', title: 'Soul', creator: 'Pete Docter',
    year: '2020', language: 'English', rating: '8.0', emoji: '🎷',
    moods: ['stressed', 'chill', 'sad', 'latenight'],
    tags: ['Hollywood', 'Pixar', 'Peaceful'],
    desc: 'Warm jazz and a soothing reminder that life is about savoring the little sparks.',
    gradient: 'linear-gradient(135deg, #38bdf8, #a78bfa)'
  },
  {
    id: 'm57', type: 'movie', title: 'Paddington 2', creator: 'Paul King',
    year: '2017', language: 'English', rating: '7.8', emoji: '🐻',
    moods: ['stressed', 'happy', 'chill'],
    tags: ['Hollywood', 'Comfort', 'Wholesome'],
    desc: 'Pure joy and kindness wrapped in marmalade sandwiches and warm London charm.',
    gradient: 'linear-gradient(135deg, #f59e0b, #2563eb)'
  },
  {
    id: 'm58', type: 'movie', title: 'Shutter Island', creator: 'Martin Scorsese',
    year: '2010', language: 'English', rating: '8.2', emoji: '🏝️',
    moods: ['latenight', 'sad'],
    tags: ['Hollywood', 'Thriller', 'Twist'],
    desc: 'Moody, gripping psychological mystery built for dark rooms and late nights.',
    gradient: 'linear-gradient(135deg, #334155, #0f766e)'
  },
  {
    id: 'm59', type: 'movie', title: 'Her', creator: 'Spike Jonze',
    year: '2013', language: 'English', rating: '8.0', emoji: '💌',
    moods: ['latenight', 'romantic', 'sad', 'chill'],
    tags: ['Hollywood', 'Sci-Fi', 'Dreamy'],
    desc: 'Soft pastel loneliness and a hauntingly tender story about connection.',
    gradient: 'linear-gradient(135deg, #f43f5e, #fb923c)'
  },
  {
    id: 'm60', type: 'movie', title: 'Coco', creator: 'Lee Unkrich',
    year: '2017', language: 'English', rating: '8.4', emoji: '🎸',
    moods: ['happy', 'sad', 'chill'],
    tags: ['Hollywood', 'Pixar', 'Family'],
    desc: 'Vibrant colors, gorgeous music, and a tear-jerking celebration of memory.',
    gradient: 'linear-gradient(135deg, #f97316, #9333ea)'
  },

  // === MOVIES: NEW BOLLYWOOD & SOUTH INDIAN (2024–2025) ===
  {
    id: 'm61', type: 'movie', title: 'Laapataa Ladies', creator: 'Kiran Rao',
    year: '2024', language: 'Hindi', rating: '8.4', emoji: '🚂',
    moods: ['happy', 'chill', 'stressed'],
    tags: ['Bollywood', 'Comedy', 'Heartwarming'],
    desc: 'Gentle humor, big heart, and an effortless crowd-pleaser full of charm.',
    gradient: 'linear-gradient(135deg, #ec4899, #f59e0b)'
  },
  {
    id: 'm62', type: 'movie', title: 'Stree 2', creator: 'Amar Kaushik',
    year: '2024', language: 'Hindi', rating: '7.0', emoji: '👻',
    moods: ['happy', 'hype', 'latenight'],
    tags: ['Bollywood', 'Horror-Comedy', 'Blockbuster'],
    desc: 'Sarkate ka aatank meets hilarious one-liners in a full-on theater entertainer.',
    gradient: 'linear-gradient(135deg, #dc2626, #4c1d95)'
  },
  {
    id: 'm63', type: 'movie', title: 'Amar Singh Chamkila', creator: 'Imtiaz Ali',
    year: '2024', language: 'Hindi', rating: '7.8', emoji: '🎤',
    moods: ['motivated', 'sad', 'latenight'],
    tags: ['Bollywood', 'Music', 'Biopic'],
    desc: 'Raw, electrifying A.R. Rahman musical tribute to Punjab’s iconic voice.',
    gradient: 'linear-gradient(135deg, #f59e0b, #15803d)'
  },
  {
    id: 'm64', type: 'movie', title: 'Kill', creator: 'Nikhil Nagesh Bhat',
    year: '2024', language: 'Hindi', rating: '7.6', emoji: '🚆',
    moods: ['hype', 'latenight'],
    tags: ['Bollywood', 'Action', 'Brutal'],
    desc: 'Relentless, bone-crunching close-quarters action aboard a speeding night train.',
    gradient: 'linear-gradient(135deg, #991b1b, #0f172a)'
  },
  {
    id: 'm65', type: 'movie', title: 'Chhaava', creator: 'Laxman Utekar',
    year: '2025', language: 'Hindi', rating: '7.5', emoji: '🦁',
    moods: ['hype', 'motivated'],
    tags: ['Bollywood', 'Historical', 'Epic'],
    desc: 'Fierce courage, grand battle sequences, and roaring crowd energy.',
    gradient: 'linear-gradient(135deg, #ea580c, #7f1d1d)'
  },
  {
    id: 'm66', type: 'movie', title: 'Kalki 2898 AD', creator: 'Nag Ashwin',
    year: '2024', language: 'South', rating: '7.0', emoji: '⚡',
    moods: ['hype', 'latenight'],
    tags: ['South Indian', 'Sci-Fi', 'Mythology'],
    desc: 'Dystopian future collides with ancient Indian mythology on a massive scale.',
    gradient: 'linear-gradient(135deg, #0ea5e9, #f97316)'
  },
  {
    id: 'm67', type: 'movie', title: 'Manjummel Boys', creator: 'Chidambaram',
    year: '2024', language: 'South', rating: '8.2', emoji: '🕳️',
    moods: ['hype', 'motivated', 'sad'],
    tags: ['South Indian', 'Survival', 'True Story'],
    desc: 'Gripping cave-rescue thriller driven by unbreakable friendship and sheer guts.',
    gradient: 'linear-gradient(135deg, #16a34a, #1e293b)'
  },
  {
    id: 'm68', type: 'movie', title: 'Aavesham', creator: 'Jithu Madhavan',
    year: '2024', language: 'South', rating: '7.8', emoji: '🕶️',
    moods: ['hype', 'happy'],
    tags: ['South Indian', 'Comedy', 'Mass'],
    desc: 'Fahadh Faasil steals every single frame in this wildly entertaining campus riot.',
    gradient: 'linear-gradient(135deg, #eab308, #dc2626)'
  },
  {
    id: 'm69', type: 'movie', title: 'Maharaja', creator: 'Nithilan Saminathan',
    year: '2024', language: 'South', rating: '8.4', emoji: '💈',
    moods: ['latenight', 'hype', 'sad'],
    tags: ['South Indian', 'Thriller', 'Twist'],
    desc: 'A quiet barber, a missing dustbin, and one of the sharpest screenplays in years.',
    gradient: 'linear-gradient(135deg, #475569, #dc2626)'
  },
  {
    id: 'm70', type: 'movie', title: 'Lucky Baskhar', creator: 'Venky Atluri',
    year: '2024', language: 'South', rating: '8.0', emoji: '💰',
    moods: ['hype', 'motivated', 'chill'],
    tags: ['South Indian', 'Crime', 'Smart'],
    desc: 'Slick 1980s financial drama with sharp twists and irresistible swagger.',
    gradient: 'linear-gradient(135deg, #059669, #ca8a04)'
  },
  {
    id: 'm71', type: 'movie', title: 'Pushpa 2: The Rule', creator: 'Sukumar',
    year: '2024', language: 'South', rating: '6.5', emoji: '🔥',
    moods: ['hype'],
    tags: ['South Indian', 'Mass', 'Action'],
    desc: 'Unapologetic mass elevation, fiery dialogues, and Allu Arjun in full wildfire mode.',
    gradient: 'linear-gradient(135deg, #dc2626, #b45309)'
  },
  {
    id: 'm72', type: 'movie', title: 'Sitaare Zameen Par', creator: 'R. S. Prasanna',
    year: '2025', language: 'Hindi', rating: '7.4', emoji: '🏀',
    moods: ['happy', 'funny', 'motivated', 'chill'],
    tags: ['Bollywood', 'Sports', 'Heartwarming'],
    desc: 'Uplifting basketball comedy-drama filled with warmth, laughter, and second chances.',
    gradient: 'linear-gradient(135deg, #f59e0b, #2563eb)'
  },
  {
    id: 'm73', type: 'movie', title: 'Saiyaara', creator: 'Mohit Suri',
    year: '2025', language: 'Hindi', rating: '7.0', emoji: '🎶',
    moods: ['romantic', 'sad', 'latenight'],
    tags: ['Bollywood', 'Romance', 'Music'],
    desc: 'Passionate young love, soulful melodies, and classic emotional heartbreak.',
    gradient: 'linear-gradient(135deg, #ec4899, #4f46e5)'
  },

  // === MOVIES: KOREAN / GLOBAL ===
  {
    id: 'm74', type: 'movie', title: 'Parasite', creator: 'Bong Joon-ho',
    year: '2019', language: 'Global', rating: '8.5', emoji: '🏠',
    moods: ['latenight', 'hype', 'sad'],
    tags: ['Korean', 'Thriller', 'Oscar Winner'],
    desc: 'Razor-sharp dark comedy that spirals into an unforgettable social thriller.',
    gradient: 'linear-gradient(135deg, #16a34a, #0f172a)'
  },
  {
    id: 'm75', type: 'movie', title: 'Past Lives', creator: 'Celine Song',
    year: '2023', language: 'Global', rating: '7.8', emoji: '🗽',
    moods: ['romantic', 'sad', 'latenight', 'chill'],
    tags: ['Korean', 'Romance', 'Poetic'],
    desc: 'Quiet, aching beauty about childhood destiny, timing, and what-ifs.',
    gradient: 'linear-gradient(135deg, #6366f1, #f472b6)'
  },
  {
    id: 'm76', type: 'movie', title: 'Flow', creator: 'Gints Zilbalodis',
    year: '2024', language: 'Global', rating: '7.9', emoji: '🐈‍⬛',
    moods: ['stressed', 'chill', 'latenight'],
    tags: ['Global', 'Animation', 'Peaceful'],
    desc: 'Dialogue-free, hypnotic animated voyage of a brave cat across a flooded world.',
    gradient: 'linear-gradient(135deg, #0d9488, #3b82f6)'
  },

  // === SONGS: HAPPY ===
  {
    id: 's1', type: 'song', title: 'Ilahi', creator: 'Arijit Singh',
    year: '2013', language: 'Hindi', rating: '4.9', emoji: '🌍',
    moods: ['happy', 'chill'],
    tags: ['Travel', 'Upbeat', 'Bollywood'],
    desc: 'Instant wanderlust anthem that makes every road feel like a movie montage.',
    gradient: 'linear-gradient(135deg, #facc15, #22d3ee)'
  },
  {
    id: 's2', type: 'song', title: 'Good Life', creator: 'OneRepublic',
    year: '2009', language: 'English', rating: '4.8', emoji: '☀️',
    moods: ['happy', 'chill'],
    tags: ['Pop', 'Whistle', 'Feel-Good'],
    desc: 'Breezy, optimistic pop track that immediately lifts your mood.',
    gradient: 'linear-gradient(135deg, #fb923c, #facc15)'
  },
  {
    id: 's3', type: 'song', title: 'Badtameez Dil', creator: 'Benny Dayal',
    year: '2013', language: 'Hindi', rating: '4.8', emoji: '🎉',
    moods: ['happy', 'hype'],
    tags: ['Dance', 'Party', 'Classic'],
    desc: 'Pure chaotic joy — impossible to sit still when the drop hits.',
    gradient: 'linear-gradient(135deg, #f43f5e, #facc15)'
  },
  {
    id: 's4', type: 'song', title: 'Lover', creator: 'Diljit Dosanjh',
    year: '2021', language: 'Punjabi', rating: '4.9', emoji: '✨',
    moods: ['happy', 'romantic', 'chill'],
    tags: ['Punjabi', 'Groovy', 'Vibe'],
    desc: 'Smooth beats and effortless Punjabi swag for sunny afternoon drives.',
    gradient: 'linear-gradient(135deg, #f59e0b, #ec4899)'
  },

  // === SONGS: SAD ===
  {
    id: 's5', type: 'song', title: 'Channa Mereya', creator: 'Arijit Singh',
    year: '2016', language: 'Hindi', rating: '4.9', emoji: '💔',
    moods: ['sad', 'latenight'],
    tags: ['Heartbreak', 'Soulful', 'Acoustic'],
    desc: 'The undisputed heartbreak ballad when you just need a good quiet release.',
    gradient: 'linear-gradient(135deg, #3b82f6, #1e3a8a)'
  },
  {
    id: 's6', type: 'song', title: 'Agar Tum Saath Ho', creator: 'Alka Yagnik, Arijit Singh',
    year: '2015', language: 'Hindi', rating: '5.0', emoji: '🥹',
    moods: ['sad', 'romantic', 'latenight'],
    tags: ['A.R. Rahman', 'Emotional', 'Deep'],
    desc: 'Poetic, haunting, and heartbreakingly gentle all at once.',
    gradient: 'linear-gradient(135deg, #60a5fa, #818cf8)'
  },
  {
    id: 's7', type: 'song', title: 'Fix You', creator: 'Coldplay',
    year: '2005', language: 'English', rating: '4.9', emoji: '🕯️',
    moods: ['sad', 'stressed', 'motivated'],
    tags: ['Alternative', 'Comfort', 'Anthem'],
    desc: 'Starts fragile and soft, builds into a warm hug in song form.',
    gradient: 'linear-gradient(135deg, #6366f1, #38bdf8)'
  },
  {
    id: 's8', type: 'song', title: 'Husn', creator: 'Anuv Jain',
    year: '2023', language: 'Hindi', rating: '4.8', emoji: '🍂',
    moods: ['sad', 'latenight', 'chill'],
    tags: ['Indie', 'Acoustic', 'Soft'],
    desc: 'Minimal guitar and tender lyrics that feel like a late-night voice note.',
    gradient: 'linear-gradient(135deg, #64748b, #6366f1)'
  },

  // === SONGS: CHILL & STRESSED ===
  {
    id: 's9', type: 'song', title: 'Kasoor', creator: 'Prateek Kuhad',
    year: '2020', language: 'Hindi', rating: '4.9', emoji: '🎧',
    moods: ['chill', 'romantic', 'stressed'],
    tags: ['Indie', 'Warm', 'Acoustic'],
    desc: 'Easygoing indie magic that slows down a busy brain.',
    gradient: 'linear-gradient(135deg, #2dd4bf, #60a5fa)'
  },
  {
    id: 's10', type: 'song', title: 'Weightless', creator: 'Marconi Union',
    year: '2011', language: 'English', rating: '4.7', emoji: '🍃',
    moods: ['stressed', 'chill', 'latenight'],
    tags: ['Ambient', 'Sleep', 'Focus'],
    desc: 'Scientifically crafted ambient track made to lower stress and heart rate.',
    gradient: 'linear-gradient(135deg, #10b981, #38bdf8)'
  },
  {
    id: 's11', type: 'song', title: 'Khaabon Ke Parinday', creator: 'Mohit Chauhan, Alyssa',
    year: '2011', language: 'Hindi', rating: '4.9', emoji: '🕊️',
    moods: ['chill', 'stressed', 'happy'],
    tags: ['Breezy', 'Travel', 'Calm'],
    desc: 'Cool wind, open highway, zero worries — timeless peace.',
    gradient: 'linear-gradient(135deg, #34d399, #2dd4bf)'
  },
  {
    id: 's12', type: 'song', title: 'Excuses', creator: 'AP Dhillon, Gurinder Gill',
    year: '2020', language: 'Punjabi', rating: '4.7', emoji: '🚘',
    moods: ['chill', 'latenight', 'hype'],
    tags: ['Punjabi', 'Late Drive', 'Trap'],
    desc: 'Crispy midnight beat that fits windows-down night cruising.',
    gradient: 'linear-gradient(135deg, #8b5cf6, #06b6d4)'
  },

  // === SONGS: HYPE & MOTIVATED ===
  {
    id: 's13', type: 'song', title: 'Blinding Lights', creator: 'The Weeknd',
    year: '2019', language: 'English', rating: '4.9', emoji: '🚨',
    moods: ['hype', 'latenight'],
    tags: ['Synthwave', 'Pop', 'Energy'],
    desc: 'Electric 80s synths that turn any walk into a neon action scene.',
    gradient: 'linear-gradient(135deg, #f43f5e, #a855f7)'
  },
  {
    id: 's14', type: 'song', title: 'Zinda', creator: 'Siddharth Mahadevan',
    year: '2013', language: 'Hindi', rating: '4.9', emoji: '🏃',
    moods: ['motivated', 'hype'],
    tags: ['Workout', 'Rock', 'Gym'],
    desc: 'Pure fire from the first drumbeat — unbeatable for gym and grind mode.',
    gradient: 'linear-gradient(135deg, #ef4444, #facc15)'
  },
  {
    id: 's15', type: 'song', title: 'Lose Yourself', creator: 'Eminem',
    year: '2002', language: 'English', rating: '5.0', emoji: '🎤',
    moods: ['motivated', 'hype'],
    tags: ['Hip-Hop', 'Focus', 'Classic'],
    desc: 'The ultimate lock-in anthem when you only get one shot.',
    gradient: 'linear-gradient(135deg, #22c55e, #0f172a)'
  },
  {
    id: 's16', type: 'song', title: 'Kar Har Maidaan Fateh', creator: 'Sukhwinder Singh',
    year: '2018', language: 'Hindi', rating: '4.8', emoji: '⚔️',
    moods: ['motivated'],
    tags: ['Inspiring', 'Power', 'Study'],
    desc: 'Goosebump-inducing energy for tackling big exams, deadlines, or goals.',
    gradient: 'linear-gradient(135deg, #10b981, #eab308)'
  },
  {
    id: 's17', type: 'song', title: '295', creator: 'Sidhu Moose Wala',
    year: '2021', language: 'Punjabi', rating: '4.9', emoji: '🔥',
    moods: ['hype', 'motivated', 'latenight'],
    tags: ['Punjabi', 'Real', 'Bold'],
    desc: 'Raw lyrics, heavy atmosphere, and commanding presence.',
    gradient: 'linear-gradient(135deg, #dc2626, #334155)'
  },

  // === SONGS: ROMANTIC & LATE NIGHT ===
  {
    id: 's18', type: 'song', title: 'Raataan Lambiyan', creator: 'Jubin Nautiyal, Asees Kaur',
    year: '2021', language: 'Hindi', rating: '4.8', emoji: '💕',
    moods: ['romantic', 'chill'],
    tags: ['Soft', 'Love', 'Melody'],
    desc: 'Sweet, dreamy melody made for cozy evenings and smiling at your phone.',
    gradient: 'linear-gradient(135deg, #f472b6, #fb7185)'
  },
  {
    id: 's19', type: 'song', title: 'Perfect', creator: 'Ed Sheeran',
    year: '2017', language: 'English', rating: '4.8', emoji: '💍',
    moods: ['romantic'],
    tags: ['Ballad', 'Slow Dance', 'Classic'],
    desc: 'Timeless slow-dance warmth with heartfelt acoustic vocals.',
    gradient: 'linear-gradient(135deg, #ec4899, #c084fc)'
  },
  {
    id: 's20', type: 'song', title: 'Night Changes', creator: 'One Direction',
    year: '2014', language: 'English', rating: '4.8', emoji: '🌙',
    moods: ['latenight', 'romantic', 'sad'],
    tags: ['Nostalgia', 'Soft Pop', 'Midnight'],
    desc: 'Soft nostalgic magic for starring out the window at 1 AM.',
    gradient: 'linear-gradient(135deg, #8b5cf6, #3b82f6)'
  },
  {
    id: 's21', type: 'song', title: 'Khamoshiyan', creator: 'Arijit Singh',
    year: '2015', language: 'Hindi', rating: '4.8', emoji: '🌌',
    moods: ['latenight', 'romantic'],
    tags: ['Quiet', 'Melody', 'Midnight'],
    desc: 'Velvety, atmospheric track crafted for headphones in the dark.',
    gradient: 'linear-gradient(135deg, #6366f1, #ec4899)'
  },

  // === ANIME ===
  {
    id: 'a1', type: 'anime', title: 'Attack on Titan', creator: 'Hajime Isayama',
    year: '2013', language: 'Global', rating: '9.1', emoji: '⚔️',
    moods: ['action', 'hype', 'thriller', 'heartbreaking', 'latenight'],
    tags: ['Anime', 'Action', 'Masterpiece'],
    desc: 'Humanity’s desperate war against giant Titans packed with shocking twists and epic OST.',
    gradient: 'linear-gradient(135deg, #991b1b, #1f2937)'
  },
  {
    id: 'a2', type: 'anime', title: 'Demon Slayer: Kimetsu no Yaiba', creator: 'Haruo Sotozaki',
    year: '2019', language: 'Global', rating: '8.6', emoji: '🗡️',
    moods: ['action', 'hype', 'adventure', 'family', 'heartbreaking'],
    tags: ['Anime', 'Animation', 'Action'],
    desc: 'Jaw-dropping sword animation and a brother’s fierce love to save his sister.',
    gradient: 'linear-gradient(135deg, #0d9488, #dc2626)'
  },
  {
    id: 'a3', type: 'anime', title: 'Jujutsu Kaisen', creator: 'Sunghoo Park',
    year: '2020', language: 'Global', rating: '8.5', emoji: '🤞',
    moods: ['action', 'hype', 'thriller', 'latenight'],
    tags: ['Anime', 'Dark Fantasy', 'Action'],
    desc: 'High-voltage cursed energy battles, iconic characters, and pure hype fights.',
    gradient: 'linear-gradient(135deg, #7c3aed, #0f172a)'
  },
  {
    id: 'a4', type: 'anime', title: 'Your Name', creator: 'Makoto Shinkai',
    year: '2016', language: 'Global', rating: '8.4', emoji: '☄️',
    moods: ['romantic', 'heartbreaking', 'sad', 'nostalgic', 'chill'],
    tags: ['Anime', 'Romance', 'Poetic'],
    desc: 'Breathtaking skies, body-swapping destiny, and a love story that hits straight in the heart.',
    gradient: 'linear-gradient(135deg, #ec4899, #2563eb)'
  },
  {
    id: 'a5', type: 'anime', title: 'One Piece', creator: 'Eiichiro Oda',
    year: '1999', language: 'Global', rating: '9.0', emoji: '🏴‍☠️',
    moods: ['adventure', 'funny', 'happy', 'hype', 'motivated', 'nostalgic'],
    tags: ['Anime', 'Adventure', 'Comedy'],
    desc: 'The ultimate pirate voyage about dreams, laughter, and unbreakable crew loyalty.',
    gradient: 'linear-gradient(135deg, #f59e0b, #0ea5e9)'
  },
  {
    id: 'a6', type: 'anime', title: 'Death Note', creator: 'Tetsuro Araki',
    year: '2006', language: 'Global', rating: '8.9', emoji: '📓',
    moods: ['thriller', 'latenight', 'hype'],
    tags: ['Anime', 'Mystery', 'Mind-Game'],
    desc: 'A deadly notebook triggers the sharpest cat-and-mouse genius battle in anime history.',
    gradient: 'linear-gradient(135deg, #334155, #7f1d1d)'
  },
  {
    id: 'a7', type: 'anime', title: 'Solo Leveling', creator: 'Shunsuke Nakashige',
    year: '2024', language: 'Global', rating: '8.4', emoji: '🕶️',
    moods: ['action', 'hype', 'motivated', 'adventure'],
    tags: ['Anime', 'Action', 'New'],
    desc: 'The weakest hunter unlocks a secret system and levels up into an unstoppable shadow monarch.',
    gradient: 'linear-gradient(135deg, #4f46e5, #090d16)'
  },
  {
    id: 'a8', type: 'anime', title: 'Dandadan', creator: 'Fuga Yamashiro',
    year: '2024', language: 'Global', rating: '8.5', emoji: '🛸',
    moods: ['funny', 'action', 'scifi', 'hype', 'happy'],
    tags: ['Anime', 'Comedy', 'Sci-Fi'],
    desc: 'Wildly chaotic ghosts, aliens, killer animation, and hilarious teenage energy.',
    gradient: 'linear-gradient(135deg, #f43f5e, #06b6d4)'
  },
  {
    id: 'a9', type: 'anime', title: "Frieren: Beyond Journey's End", creator: 'Keiichiro Saito',
    year: '2023', language: 'Global', rating: '8.9', emoji: '🌿',
    moods: ['chill', 'adventure', 'heartbreaking', 'stressed', 'nostalgic'],
    tags: ['Anime', 'Fantasy', 'Peaceful'],
    desc: 'Gentle, soulful journey about grief, memory, and cherishing time with the people you love.',
    gradient: 'linear-gradient(135deg, #34d399, #6366f1)'
  },
  {
    id: 'a10', type: 'anime', title: 'Spirited Away', creator: 'Hayao Miyazaki',
    year: '2001', language: 'Global', rating: '8.6', emoji: '🐉',
    moods: ['adventure', 'chill', 'family', 'nostalgic', 'stressed'],
    tags: ['Anime', 'Ghibli', 'Fantasy'],
    desc: 'Magical bathhouse spirits and pure Studio Ghibli wonder for every age.',
    gradient: 'linear-gradient(135deg, #14b8a6, #f472b6)'
  },
  {
    id: 'a11', type: 'anime', title: 'Suzume', creator: 'Makoto Shinkai',
    year: '2022', language: 'Global', rating: '7.6', emoji: '🚪',
    moods: ['adventure', 'romantic', 'heartbreaking', 'chill'],
    tags: ['Anime', 'Fantasy', 'Visuals'],
    desc: 'A healing road trip across Japan closing mysterious doors and chasing hope.',
    gradient: 'linear-gradient(135deg, #38bdf8, #f472b6)'
  },
  {
    id: 'a12', type: 'anime', title: 'Naruto Shippuden', creator: 'Masashi Kishimoto',
    year: '2007', language: 'Global', rating: '8.7', emoji: '🍥',
    moods: ['action', 'motivated', 'heartbreaking', 'adventure', 'nostalgic'],
    tags: ['Anime', 'Classic', 'Action'],
    desc: 'Zero quitting, unforgettable rivalries, and goosebump-inducing never-give-up energy.',
    gradient: 'linear-gradient(135deg, #f97316, #1d4ed8)'
  },
  {
    id: 'a13', type: 'anime', title: 'Dragon Ball Z', creator: 'Akira Toriyama',
    year: '1989', language: 'Global', rating: '8.8', emoji: '🐉',
    moods: ['action', 'hype', 'motivated', 'nostalgic', 'adventure'],
    tags: ['Anime', 'Classic', 'Action'],
    desc: 'Legendary power-ups, iconic transformations, and the purest childhood hype.',
    gradient: 'linear-gradient(135deg, #f59e0b, #ea580c)'
  },
  {
    id: 'a14', type: 'anime', title: 'Fullmetal Alchemist: Brotherhood', creator: 'Yasuhiro Irie',
    year: '2009', language: 'Global', rating: '9.1', emoji: '⚗️',
    moods: ['adventure', 'action', 'heartbreaking', 'motivated', 'thriller'],
    tags: ['Anime', 'Masterpiece', 'Adventure'],
    desc: 'Two brothers chasing redemption in a tightly woven story of sacrifice and hope.',
    gradient: 'linear-gradient(135deg, #b91c1c, #ca8a04)'
  },
  {
    id: 'a15', type: 'anime', title: 'Hunter x Hunter', creator: 'Hiroshi Koujina',
    year: '2011', language: 'Global', rating: '9.0', emoji: '🃏',
    moods: ['adventure', 'action', 'hype', 'heartbreaking', 'thriller'],
    tags: ['Anime', 'Adventure', 'Shonen'],
    desc: 'Starts bright and joyful, then evolves into one of anime’s deepest epics.',
    gradient: 'linear-gradient(135deg, #16a34a, #0f172a)'
  },
  {
    id: 'a16', type: 'anime', title: 'Bleach: Thousand-Year Blood War', creator: 'Tomohisa Taguchi',
    year: '2022', language: 'Global', rating: '9.0', emoji: '⚔️',
    moods: ['action', 'hype', 'latenight'],
    tags: ['Anime', 'Action', 'Supernatural'],
    desc: 'Razor-sharp animation, devastating Bankai reveals, and unstoppable battle momentum.',
    gradient: 'linear-gradient(135deg, #334155, #dc2626)'
  },
  {
    id: 'a17', type: 'anime', title: 'My Hero Academia', creator: 'Kenji Nagasaki',
    year: '2016', language: 'Global', rating: '8.2', emoji: '🦸',
    moods: ['motivated', 'action', 'hype', 'adventure', 'family'],
    tags: ['Anime', 'Superhero', 'Action'],
    desc: 'Go beyond! Plus Ultra! A quirkless kid fights to earn the title of greatest hero.',
    gradient: 'linear-gradient(135deg, #10b981, #ef4444)'
  },
  {
    id: 'a18', type: 'anime', title: 'Chainsaw Man', creator: 'Ryu Nakayama',
    year: '2022', language: 'Global', rating: '8.4', emoji: '🪚',
    moods: ['action', 'hype', 'funny', 'thriller', 'latenight'],
    tags: ['Anime', 'Action', 'Dark Comedy'],
    desc: 'Unhinged devil-hunting chaos paired with cinematic direction and killer style.',
    gradient: 'linear-gradient(135deg, #ea580c, #18181b)'
  },
  {
    id: 'a19', type: 'anime', title: 'One Punch Man', creator: 'Shingo Natsume',
    year: '2015', language: 'Global', rating: '8.7', emoji: '👊',
    moods: ['funny', 'action', 'hype', 'happy'],
    tags: ['Anime', 'Comedy', 'Action'],
    desc: 'The world’s strongest hero is just bored — outrageous fights and deadpan laughs.',
    gradient: 'linear-gradient(135deg, #facc15, #dc2626)'
  },
  {
    id: 'a20', type: 'anime', title: 'Mob Psycho 100', creator: 'Yuzuru Tachikawa',
    year: '2016', language: 'Global', rating: '8.6', emoji: '💯',
    moods: ['funny', 'motivated', 'action', 'heartbreaking', 'chill'],
    tags: ['Anime', 'Comedy', 'Heartwarming'],
    desc: 'Explosive psychic battles wrapped around a deeply wholesome self-growth story.',
    gradient: 'linear-gradient(135deg, #8b5cf6, #f59e0b)'
  },
  {
    id: 'a21', type: 'anime', title: 'Vinland Saga', creator: 'Shuhei Yabuta',
    year: '2019', language: 'Global', rating: '8.8', emoji: '🛡️',
    moods: ['action', 'motivated', 'heartbreaking', 'adventure', 'sad'],
    tags: ['Anime', 'Historical', 'Deep'],
    desc: 'A ferocious revenge tale that matures into a breathtaking search for peace.',
    gradient: 'linear-gradient(135deg, #475569, #b45309)'
  },
  {
    id: 'a22', type: 'anime', title: 'Kaiju No. 8', creator: 'Shigeyuki Miya',
    year: '2024', language: 'Global', rating: '8.3', emoji: '🦖',
    moods: ['action', 'hype', 'funny', 'motivated'],
    tags: ['Anime', 'New', 'Action'],
    desc: 'An underdog monster-cleaner gains kaiju power and chases his dream one more time.',
    gradient: 'linear-gradient(135deg, #06b6d4, #1e293b)'
  },
  {
    id: 'a23', type: 'anime', title: 'Black Clover', creator: 'Tatsuya Yoshihara',
    year: '2017', language: 'Global', rating: '8.3', emoji: '🍀',
    moods: ['action', 'motivated', 'adventure', 'hype', 'funny'],
    tags: ['Anime', 'Fantasy', 'Shonen'],
    desc: 'Zero magic, maximum grit — Asta screams and slashes his way toward the Wizard King.',
    gradient: 'linear-gradient(135deg, #0f172a, #16a34a)'
  },
  {
    id: 'a24', type: 'anime', title: 'Blue Lock', creator: 'Tetsuaki Watanabe',
    year: '2022', language: 'Global', rating: '8.2', emoji: '⚽',
    moods: ['hype', 'motivated', 'action'],
    tags: ['Anime', 'Sports', 'Intense'],
    desc: 'High-ego, do-or-die football survival designed to forge Japan’s deadliest striker.',
    gradient: 'linear-gradient(135deg, #1d4ed8, #0f172a)'
  },
  {
    id: 'a25', type: 'anime', title: 'Haikyuu!!', creator: 'Susumu Mitsunaka',
    year: '2014', language: 'Global', rating: '8.7', emoji: '🏐',
    moods: ['motivated', 'hype', 'happy', 'funny', 'nostalgic'],
    tags: ['Anime', 'Sports', 'Feel-Good'],
    desc: 'Pure teamwork adrenaline, unforgettable rallies, and joyful underdog spirit.',
    gradient: 'linear-gradient(135deg, #f97316, #1e293b)'
  },
  {
    id: 'a26', type: 'anime', title: 'Spy x Family', creator: 'Kazuhiro Furuhashi',
    year: '2022', language: 'Global', rating: '8.3', emoji: '🕵️',
    moods: ['funny', 'happy', 'family', 'chill', 'stressed'],
    tags: ['Anime', 'Comedy', 'Wholesome'],
    desc: 'A spy, an assassin, and a telepathic kid pretend to be a normal family — pure joy.',
    gradient: 'linear-gradient(135deg, #ec4899, #10b981)'
  },
  {
    id: 'a27', type: 'anime', title: 'Sakamoto Days', creator: 'Masaki Watanabe',
    year: '2025', language: 'Global', rating: '7.9', emoji: '🛒',
    moods: ['action', 'funny', 'happy', 'hype'],
    tags: ['Anime', 'New', 'Action-Comedy'],
    desc: 'A retired legendary hitman runs a grocery store and protects his family with wild flair.',
    gradient: 'linear-gradient(135deg, #ef4444, #facc15)'
  },
  {
    id: 'a28', type: 'anime', title: 'A Silent Voice', creator: 'Naoko Yamada',
    year: '2016', language: 'Global', rating: '8.1', emoji: '🦋',
    moods: ['heartbreaking', 'sad', 'romantic', 'stressed'],
    tags: ['Anime', 'Emotional', 'Healing'],
    desc: 'A deeply moving story about regret, bullying, forgiveness, and learning to listen.',
    gradient: 'linear-gradient(135deg, #60a5fa, #f472b6)'
  },
  {
    id: 'a29', type: 'anime', title: 'Violet Evergarden', creator: 'Taichi Ishidate',
    year: '2018', language: 'Global', rating: '8.4', emoji: '✉️',
    moods: ['heartbreaking', 'sad', 'chill', 'romantic'],
    tags: ['Anime', 'Poetic', 'Visuals'],
    desc: 'Gorgeous animation and tear-jerking letters exploring what “I love you” truly means.',
    gradient: 'linear-gradient(135deg, #38bdf8, #818cf8)'
  },
  {
    id: 'a30', type: 'anime', title: 'Your Lie in April', creator: 'Kyohei Ishiguro',
    year: '2014', language: 'Global', rating: '8.5', emoji: '🎹',
    moods: ['heartbreaking', 'sad', 'romantic', 'nostalgic'],
    tags: ['Anime', 'Music', 'Emotional'],
    desc: 'Spring petals, soaring piano, and one of the most heartbreaking stories ever told.',
    gradient: 'linear-gradient(135deg, #f472b6, #38bdf8)'
  },
  {
    id: 'a31', type: 'anime', title: 'I Want to Eat Your Pancreas', creator: 'Shinichiro Ushijima',
    year: '2018', language: 'Global', rating: '8.0', emoji: '🌸',
    moods: ['heartbreaking', 'sad', 'romantic'],
    tags: ['Anime', 'Emotional', 'Romance'],
    desc: 'Quiet, tender, and devastatingly warm celebration of living every single day.',
    gradient: 'linear-gradient(135deg, #fb7185, #fbbf24)'
  },
  {
    id: 'a32', type: 'anime', title: 'Kaguya-sama: Love Is War', creator: 'Mamoru Hatakeyama',
    year: '2019', language: 'Global', rating: '8.5', emoji: '❤️',
    moods: ['funny', 'romantic', 'happy', 'chill'],
    tags: ['Anime', 'Rom-Com', 'Comedy'],
    desc: 'Two genius students turn confessing love into hilarious psychological warfare.',
    gradient: 'linear-gradient(135deg, #e11d48, #f472b6)'
  },
  {
    id: 'a33', type: 'anime', title: 'Steins;Gate', creator: 'Hiroshi Hamasaki',
    year: '2011', language: 'Global', rating: '8.8', emoji: '⏰',
    moods: ['scifi', 'thriller', 'latenight', 'heartbreaking'],
    tags: ['Anime', 'Sci-Fi', 'Time Travel'],
    desc: 'A quirky microwave sends texts to the past — spiraling into an unforgettable thriller.',
    gradient: 'linear-gradient(135deg, #0ea5e9, #4c1d95)'
  },
  {
    id: 'a34', type: 'anime', title: 'Code Geass', creator: 'Goro Taniguchi',
    year: '2006', language: 'Global', rating: '8.7', emoji: '♟️',
    moods: ['thriller', 'action', 'hype', 'scifi', 'latenight'],
    tags: ['Anime', 'Mind-Game', 'Classic'],
    desc: 'A brilliant prince gains the power of absolute obedience in a masterclass rebellion.',
    gradient: 'linear-gradient(135deg, #7c3aed, #dc2626)'
  },
  {
    id: 'a35', type: 'anime', title: 'Cyberpunk: Edgerunners', creator: 'Hiroyuki Imaishi',
    year: '2022', language: 'Global', rating: '8.3', emoji: '🌃',
    moods: ['scifi', 'action', 'heartbreaking', 'latenight', 'hype'],
    tags: ['Anime', 'Cyberpunk', 'Neon'],
    desc: 'Neon-drenched Night City tragedy fueled by blistering action and raw emotion.',
    gradient: 'linear-gradient(135deg, #facc15, #ec4899)'
  },
  {
    id: 'a36', type: 'anime', title: 'Dr. Stone', creator: 'Shinya Iino',
    year: '2019', language: 'Global', rating: '8.1', emoji: '🧪',
    moods: ['adventure', 'scifi', 'motivated', 'funny', 'happy'],
    tags: ['Anime', 'Sci-Fi', 'Adventure'],
    desc: 'Humanity turns to stone — and a teenage genius rebuilds civilization with science.',
    gradient: 'linear-gradient(135deg, #22c55e, #0ea5e9)'
  },

  // === K-DRAMAS ===
  {
    id: 'k1', type: 'kdrama', title: 'Crash Landing on You', creator: 'Lee Jeong-hyo',
    year: '2019', language: 'Global', rating: '8.7', emoji: '🪂',
    moods: ['romantic', 'funny', 'heartbreaking', 'happy', 'chill'],
    tags: ['K-Drama', 'Romance', 'Classic'],
    desc: 'A paragliding mishap sparks an unforgettable cross-border love story full of laughs and tears.',
    gradient: 'linear-gradient(135deg, #ec4899, #10b981)'
  },
  {
    id: 'k2', type: 'kdrama', title: 'Goblin', creator: 'Lee Eung-bok',
    year: '2016', language: 'Global', rating: '8.6', emoji: '🍁',
    moods: ['romantic', 'heartbreaking', 'sad', 'nostalgic', 'latenight'],
    tags: ['K-Drama', 'Fantasy', 'Soulful'],
    desc: 'Poetic winter romance, legendary bromance, and an OST that lingers forever.',
    gradient: 'linear-gradient(135deg, #6366f1, #f97316)'
  },
  {
    id: 'k3', type: 'kdrama', title: 'Business Proposal', creator: 'Park Seon-ho',
    year: '2022', language: 'Global', rating: '8.1', emoji: '💼',
    moods: ['funny', 'romantic', 'happy', 'chill', 'stressed'],
    tags: ['K-Drama', 'Rom-Com', 'Feel-Good'],
    desc: 'Bingeable blind-date chaos, witty CEO romance, and pure stress-free laughter.',
    gradient: 'linear-gradient(135deg, #f472b6, #facc15)'
  },
  {
    id: 'k4', type: 'kdrama', title: 'Queen of Tears', creator: 'Jang Young-woo',
    year: '2024', language: 'Global', rating: '8.2', emoji: '👑',
    moods: ['romantic', 'heartbreaking', 'sad'],
    tags: ['K-Drama', 'Romance', 'Emotional'],
    desc: 'A powerful married couple rediscovers love amid crisis, humor, and heavy tears.',
    gradient: 'linear-gradient(135deg, #e11d48, #818cf8)'
  },
  {
    id: 'k5', type: 'kdrama', title: 'Lovely Runner', creator: 'Yoon Jong-ho',
    year: '2024', language: 'Global', rating: '8.6', emoji: '☔',
    moods: ['romantic', 'funny', 'happy', 'nostalgic'],
    tags: ['K-Drama', 'Time Travel', 'Rom-Com'],
    desc: 'Sweet, hilarious time-slip romance bursting with heart-fluttering yellow umbrella vibes.',
    gradient: 'linear-gradient(135deg, #facc15, #ec4899)'
  },
  {
    id: 'k6', type: 'kdrama', title: 'Squid Game', creator: 'Hwang Dong-hyuk',
    year: '2021', language: 'Global', rating: '8.0', emoji: '🦑',
    moods: ['thriller', 'action', 'hype', 'latenight'],
    tags: ['K-Drama', 'Survival', 'Thriller'],
    desc: 'Childhood games turned deadly high-stakes survival phenomenon.',
    gradient: 'linear-gradient(135deg, #db2777, #0f172a)'
  },
  {
    id: 'k7', type: 'kdrama', title: 'All of Us Are Dead', creator: 'Lee Jae-kyoo',
    year: '2022', language: 'Global', rating: '7.5', emoji: '🧟',
    moods: ['thriller', 'action', 'hype', 'latenight'],
    tags: ['K-Drama', 'Zombie', 'Survival'],
    desc: 'Relentless high-school zombie outbreak with brutal tension and brave friendships.',
    gradient: 'linear-gradient(135deg, #b91c1c, #334155)'
  },
  {
    id: 'k8', type: 'kdrama', title: 'Itaewon Class', creator: 'Kim Sung-yoon',
    year: '2020', language: 'Global', rating: '8.2', emoji: '🍻',
    moods: ['motivated', 'hype', 'romantic'],
    tags: ['K-Drama', 'Underdog', 'Inspiring'],
    desc: 'Pure comeback fire about grit, loyalty, and building an empire against all odds.',
    gradient: 'linear-gradient(135deg, #f59e0b, #1e293b)'
  },
  {
    id: 'k9', type: 'kdrama', title: 'Twenty-Five Twenty-One', creator: 'Jung Ji-hyun',
    year: '2022', language: 'Global', rating: '8.6', emoji: '🤺',
    moods: ['nostalgic', 'heartbreaking', 'romantic', 'happy', 'sad'],
    tags: ['K-Drama', 'Youth', 'Poetic'],
    desc: 'Golden youth, fierce dreams, and one of K-Drama’s most unforgettable bittersweet endings.',
    gradient: 'linear-gradient(135deg, #38bdf8, #f472b6)'
  },
  {
    id: 'k10', type: 'kdrama', title: 'Hometown Cha-Cha-Cha', creator: 'Yu Je-won',
    year: '2021', language: 'Global', rating: '8.4', emoji: '🌊',
    moods: ['chill', 'stressed', 'romantic', 'funny', 'happy'],
    tags: ['K-Drama', 'Comfort', 'Seaside'],
    desc: 'Healing seaside village warmth, gentle laughs, and cozy dimpled romance.',
    gradient: 'linear-gradient(135deg, #2dd4bf, #38bdf8)'
  },
  {
    id: 'k11', type: 'kdrama', title: 'When Life Gives You Tangerines', creator: 'Kim Won-seok',
    year: '2025', language: 'Global', rating: '9.1', emoji: '🍊',
    moods: ['heartbreaking', 'romantic', 'nostalgic', 'family', 'sad'],
    tags: ['K-Drama', 'New', 'Emotional'],
    desc: 'Sweeping Jeju Island love and family saga that moves across seasons with deep warmth.',
    gradient: 'linear-gradient(135deg, #f97316, #6366f1)'
  },
  {
    id: 'k12', type: 'kdrama', title: 'Vincenzo', creator: 'Kim Hee-won',
    year: '2021', language: 'Global', rating: '8.4', emoji: '🦅',
    moods: ['funny', 'action', 'thriller', 'hype'],
    tags: ['K-Drama', 'Dark Comedy', 'Crime'],
    desc: 'Stylish Korean-Italian consigliere delivers badass justice with outrageous comedy.',
    gradient: 'linear-gradient(135deg, #475569, #eab308)'
  }
];

// State
const STORAGE_KEY = 'vibepick_saved_ids_v1';
const COVER_CACHE_KEY = 'vibepick_cover_cache_v2';
const LAST_TOP_KEY = 'vibepick_last_top_v1';
let state = {
  hasStarted: false,
  mood: null,
  type: 'all',
  language: 'all',
  sort: 'featured',
  search: '',
  orderSeed: buildFreshOrder(),
  savedIds: loadSavedIds()
};

const coverCache = loadCoverCache();
const pendingCoverIds = new Set();
const coverQueue = [];
let activeCoverFetches = 0;
const MAX_CONCURRENT_COVERS = 4;
let coverObserver = null;

// DOM Elements
const moodGrid = document.getElementById('moodGrid');
const brandHome = document.getElementById('brandHome');
const activeMoodLabel = document.getElementById('activeMoodLabel');
const startPrompt = document.getElementById('startPrompt');
const controlsBar = document.getElementById('controlsBar');
const resultsMeta = document.getElementById('resultsMeta');
const startAllBtn = document.getElementById('startAllBtn');
const startHollywoodBtn = document.getElementById('startHollywoodBtn');
const startHollywoodHindiBtn = document.getElementById('startHollywoodHindiBtn');
const startAnimeBtn = document.getElementById('startAnimeBtn');
const startKdramaBtn = document.getElementById('startKdramaBtn');
const startNewBtn = document.getElementById('startNewBtn');

// Compact catalog expansion: +50 Movies (total 126) & +40 Anime (total 76)
const EXTRA_MOVIES_DATA = [
  ['m77','The Matrix','Wachowskis','1999','English','8.7','🕶️',['action','scifi','hype','latenight','thriller'],['Hollywood','Sci-Fi','Classic'],'A hacker wakes up to simulated reality and fights to free humanity.','linear-gradient(135deg,#15803d,#090d16)'],
  ['m78','Gladiator','Ridley Scott','2000','English','8.5','⚔️',['action','hype','motivated','heartbreaking'],['Hollywood','Epic','Classic'],'Betrayed Roman general rises as a gladiator seeking honor and justice.','linear-gradient(135deg,#b45309,#1f2937)'],
  ['m79','Mad Max: Fury Road','George Miller','2015','English','8.1','🔥',['action','hype','adventure'],['Hollywood','Action','Wasteland'],'Non-stop two-hour desert chase powered by roaring engines and pure fury.','linear-gradient(135deg,#ea580c,#7c2d12)'],
  ['m80','Avengers: Infinity War','Russo Brothers','2018','English','8.4','💎',['action','hype','heartbreaking','scifi'],['Hollywood','Marvel','Epic'],'Earth’s mightiest heroes unite against Thanos in a shocking cliffhanger.','linear-gradient(135deg,#6d28d9,#dc2626)'],
  ['m81','Spider-Man: No Way Home','Jon Watts','2021','English','8.2','🕸️',['action','hype','nostalgic','heartbreaking','happy'],['Hollywood','Marvel','Multiverse'],'Three generations of Spider-Man collide in a tear-jerking fan dream.','linear-gradient(135deg,#dc2626,#1d4ed8)'],
  ['m82','Iron Man','Jon Favreau','2008','English','7.9','🤖',['action','hype','funny','scifi','motivated'],['Hollywood','Marvel','Classic'],'Tony Stark builds the suit that launched the entire MCU.','linear-gradient(135deg,#b91c1c,#facc15)'],
  ['m83','The Batman','Matt Reeves','2022','English','7.8','🦇',['thriller','latenight','action'],['Hollywood','DC','Mystery'],'Rain-soaked noir detective thriller with haunting score and gritty vibe.','linear-gradient(135deg,#991b1b,#090d16)'],
  ['m84','Joker','Todd Phillips','2019','English','8.3','🤡',['sad','latenight','thriller','heartbreaking'],['Hollywood','Drama','Dark'],'A raw, unsettling descent into loneliness, madness, and chaos.','linear-gradient(135deg,#eab308,#15803d)'],
  ['m85','Fight Club','David Fincher','1999','English','8.8','🧼',['latenight','thriller','hype'],['Hollywood','Classic','Mind-Bending'],'An insomniac and a reckless soap maker shatter modern routine.','linear-gradient(135deg,#be185d,#1e293b)'],
  ['m86','Se7en','David Fincher','1995','English','8.6','📦',['thriller','latenight','sad'],['Hollywood','Crime','Mystery'],'Two detectives hunt a chilling killer through endless rain and dread.','linear-gradient(135deg,#334155,#713f12)'],
  ['m87','Gone Girl','David Fincher','2014','English','8.1','💍',['thriller','latenight'],['Hollywood','Mystery','Twist'],'A wife vanishes and every headline twists sharper than the last.','linear-gradient(135deg,#475569,#1e1b4b)'],
  ['m88','Dune','Denis Villeneuve','2021','English','8.0','🏜️',['scifi','adventure','latenight','hype'],['Hollywood','Sci-Fi','Epic'],'Vast desert worlds, towering sandworms, and hypnotic cinema scale.','linear-gradient(135deg,#d97706,#1e293b)'],
  ['m89','Avatar: The Way of Water','James Cameron','2022','English','7.5','🌊',['adventure','scifi','family','chill'],['Hollywood','Sci-Fi','Visuals'],'Breathtaking underwater Pandora adventure driven by family bonds.','linear-gradient(135deg,#0284c7,#0f766e)'],
  ['m90','Jurassic Park','Steven Spielberg','1993','English','8.2','🦖',['adventure','thriller','nostalgic','family'],['Hollywood','Classic','Adventure'],'Dinosaurs roar back to life in Spielberg’s timeless popcorn masterpiece.','linear-gradient(135deg,#15803d,#eab308)'],
  ['m91','The Lord of the Rings: The Fellowship of the Ring','Peter Jackson','2001','English','8.9','💍',['adventure','epic','nostalgic','motivated'],['Hollywood','Fantasy','Classic'],'An unforgettable fellowship sets out across Middle-earth to destroy the One Ring.','linear-gradient(135deg,#b45309,#14532d)'],
  ['m92','Harry Potter and the Prisoner of Azkaban','Alfonso Cuarón','2004','English','7.9','⚡',['adventure','nostalgic','family','chill'],['Hollywood','Fantasy','Magic'],'Moody Hogwarts magic, time-turners, and peak cozy nostalgia.','linear-gradient(135deg,#4f46e5,#1e293b)'],
  ['m93','Pirates of the Caribbean: The Curse of the Black Pearl','Gore Verbinski','2003','English','8.1','🏴‍☠️',['adventure','funny','action','nostalgic'],['Hollywood','Adventure','Comedy'],'Captain Jack Sparrow brings pure swashbuckling swagger and laughs.','linear-gradient(135deg,#0369a1,#78350f)'],
  ['m94','The Hangover','Todd Phillips','2009','English','7.7','🎰',['funny','happy','hype'],['Hollywood','Comedy','Party'],'A missing groom, a tiger, and the wildest Vegas morning-after ever.','linear-gradient(135deg,#f59e0b,#dc2626)'],
  ['m95','Superbad','Greg Mottola','2007','English','7.6','🍻',['funny','happy','nostalgic'],['Hollywood','Comedy','Teen'],'Relatable, chaotic high-school laughs that never get old.','linear-gradient(135deg,#ec4899,#f59e0b)'],
  ['m96','21 Jump Street','Phil Lord','2012','English','7.2','🚔',['funny','action','happy'],['Hollywood','Action-Comedy','Comedy'],'Two clueless cops go undercover in high school with nonstop gags.','linear-gradient(135deg,#2563eb,#f97316)'],
  ['m97','The Wolf of Wall Street','Martin Scorsese','2013','English','8.2','💸',['funny','hype','latenight'],['Hollywood','Comedy','Crime'],'Wild, outrageous rise-and-fall excess propelled by razor-sharp comedy.','linear-gradient(135deg,#16a34a,#18181b)'],
  ['m98','Catch Me If You Can','Steven Spielberg','2002','English','8.1','✈️',['chill','adventure','funny','happy'],['Hollywood','True Story','Crime'],'A charming young con artist stays one step ahead of the FBI.','linear-gradient(135deg,#0284c7,#f59e0b)'],
  ['m99','The Prestige','Christopher Nolan','2006','English','8.5','🎩',['thriller','latenight','scifi'],['Hollywood','Mystery','Twist'],'Two rival magicians trade obsession, tricks, and jaw-dropping secrets.','linear-gradient(135deg,#334155,#6366f1)'],
  ['m100','Memento','Christopher Nolan','2000','English','8.4','📸',['thriller','latenight'],['Hollywood','Mind-Bending','Mystery'],'A reverse-order puzzle thriller that keeps your brain racing.','linear-gradient(135deg,#475569,#0ea5e9)'],
  ['m101','Arrival','Denis Villeneuve','2016','English','7.9','🛸',['scifi','heartbreaking','latenight','sad'],['Hollywood','Sci-Fi','Deep'],'A linguist decodes alien language in a deeply emotional mind-bender.','linear-gradient(135deg,#4f46e5,#0f172a)'],
  ['m102','Edge of Tomorrow','Doug Liman','2014','English','7.9','⏳',['action','scifi','hype','funny'],['Hollywood','Sci-Fi','Action'],'Live. Die. Repeat. Smart, slick alien time-loop action.','linear-gradient(135deg,#ea580c,#0ea5e9)'],
  ['m103','Rocky','John G. Avildsen','1976','English','8.1','🥊',['motivated','heartbreaking','nostalgic'],['Hollywood','Sports','Classic'],'The original underdog fighter anthem that still gives chills.','linear-gradient(135deg,#dc2626,#334155)'],
  ['m104','Creed','Ryan Coogler','2015','English','7.6','🥊',['motivated','hype','action'],['Hollywood','Sports','Drama'],'Adonis steps out of his father’s shadow for one unforgettable fight.','linear-gradient(135deg,#b45309,#1f2937)'],
  ['m105','Dead Poets Society','Peter Weir','1989','English','8.1','📖',['motivated','heartbreaking','sad','nostalgic'],['Hollywood','Classic','Drama'],'Carpe Diem! Seize the day in Robin Williams’ most inspiring classic.','linear-gradient(135deg,#0f766e,#1e293b)'],
  ['m106','Eternal Sunshine of the Spotless Mind','Michel Gondry','2004','English','8.3','❄️',['heartbreaking','romantic','sad','latenight'],['Hollywood','Sci-Fi','Romance'],'Two lovers erase each other from memory — and rediscover why they hurt.','linear-gradient(135deg,#38bdf8,#ec4899)'],
  ['m107','500 Days of Summer','Marc Webb','2009','English','7.7','☀️',['heartbreaking','romantic','sad','nostalgic'],['Hollywood','Indie','Romance'],'This is not a love story — it’s a painfully honest story about love.','linear-gradient(135deg,#f59e0b,#3b82f6)'],
  ['m108','Before Sunrise','Richard Linklater','1995','English','8.1','🌅',['romantic','chill','latenight','nostalgic'],['Hollywood','Romance','Indie'],'One magical Vienna night of walking, talking, and falling quietly in love.','linear-gradient(135deg,#fb7185,#818cf8)'],
  ['m109','Up','Pete Docter','2009','English','8.3','🎈',['adventure','heartbreaking','family','happy','sad'],['Hollywood','Pixar','Adventure'],'Ten minutes that break your heart followed by a joyful floating adventure.','linear-gradient(135deg,#38bdf8,#facc15)'],
  ['m110','WALL-E','Andrew Stanton','2008','English','8.4','🤖',['scifi','romantic','family','chill','stressed'],['Hollywood','Pixar','Sci-Fi'],'A tiny lonely robot discovers hope, love, and humanity’s spark.','linear-gradient(135deg,#f59e0b,#0ea5e9)'],
  ['m111','Ratatouille','Brad Bird','2007','English','8.1','👨‍🍳',['happy','chill','stressed','family','motivated'],['Hollywood','Pixar','Food'],'Anyone can cook — warm Paris magic, laughs, and pure comfort.','linear-gradient(135deg,#ea580c,#eab308)'],
  ['m112','Kung Fu Panda','Mark Osborne','2008','English','7.6','🐼',['funny','action','family','motivated','happy'],['Hollywood','Animation','Comedy'],'Skadoosh! A noodle-loving panda becomes the unlikely Dragon Warrior.','linear-gradient(135deg,#16a34a,#f59e0b)'],
  ['m113','A Quiet Place','John Krasinski','2018','English','7.5','🤫',['thriller','latenight','heartbreaking'],['Hollywood','Horror','Thriller'],'Make a sound and die — razor-tense survival built around family love.','linear-gradient(135deg,#334155,#7f1d1d)'],
  ['m114','Get Out','Jordan Peele','2017','English','7.8','☕',['thriller','latenight'],['Hollywood','Horror','Mystery'],'Slick, unsettling social thriller packed with shocking twists.','linear-gradient(135deg,#1e293b,#7c2d12)'],
  ['m115','Twisters','Lee Isaac Chung','2024','English','6.5','🌪️',['action','adventure','hype'],['Hollywood','New','Disaster'],'High-speed storm-chasing spectacle with pure big-screen fun.','linear-gradient(135deg,#0284c7,#475569)'],
  ['m116','Kingdom of the Planet of the Apes','Wes Ball','2024','English','6.9','🦍',['adventure','scifi','action'],['Hollywood','New','Sci-Fi'],'Sweeping post-apocalyptic worldbuilding and emotional ape saga.','linear-gradient(135deg,#15803d,#78350f)'],
  ['m117','Alien: Romulus','Fede Álvarez','2024','English','7.1','👽',['thriller','scifi','latenight'],['Hollywood','New','Horror'],'Claustrophobic deep-space terror returning to Alien’s chilling roots.','linear-gradient(135deg,#0f172a,#166534)'],
  ['m118','Hera Pheri','Priyadarshan','2000','Hindi','8.2','☎️',['funny','happy','nostalgic','family'],['Bollywood','Comedy','Classic'],'Babu Bhaiya, Raju, and Shyam — undefeated peak Indian comedy.','linear-gradient(135deg,#f59e0b,#dc2626)'],
  ['m119','Bajrangi Bhaijaan','Kabir Khan','2015','Hindi','8.1','❤️',['heartbreaking','happy','family','adventure'],['Bollywood','Drama','Heartwarming'],'Pure humanity, laughter, and a cross-border journey that melts every heart.','linear-gradient(135deg,#16a34a,#f59e0b)'],
  ['m120','Bhaag Milkha Bhaag','Rakeysh Omprakash Mehra','2013','Hindi','8.2','🏃',['motivated','hype','heartbreaking'],['Bollywood','Sports','Biopic'],'Relentless discipline and goosebump-inducing comeback power.','linear-gradient(135deg,#ea580c,#15803d)'],
  ['m121','Andhadhun','Sriram Raghavan','2018','Hindi','8.2','🎹',['thriller','funny','latenight'],['Bollywood','Thriller','Twist'],'A blind pianist witnesses a murder — wickedly clever twists non-stop.','linear-gradient(135deg,#18181b,#dc2626)'],
  ['m122','Drishyam','Nishikant Kamat','2015','Hindi','8.2','🧠',['thriller','latenight','family'],['Bollywood','Thriller','Mystery'],'One unforgettable October 2nd alibi turns into a masterclass chess match.','linear-gradient(135deg,#334155,#0f766e)'],
  ['m123','K.G.F: Chapter 2','Prashanth Neel','2022','South','8.2','⛏️',['action','hype'],['South Indian','Mass','Action'],'Thunderous BGM, towering swagger, and peak mass theater elevation.','linear-gradient(135deg,#b45309,#090d16)'],
  ['m124','Baahubali 2: The Conclusion','S. S. Rajamouli','2017','South','8.2','🏹',['action','adventure','hype','heartbreaking'],['South Indian','Epic','Action'],'Finally answers why Kattappa killed Baahubali in grand mythical style.','linear-gradient(135deg,#991b1b,#ca8a04)'],
  ['m125','Salaar','Prashanth Neel','2023','South','6.6','🔥',['action','hype','latenight'],['South Indian','Mass','Action'],'Brooding worldbuilding, fierce friendship, and brutal high-scale action.','linear-gradient(135deg,#1f2937,#991b1b)'],
  ['m126','Train to Busan','Yeon Sang-ho','2016','Global','7.6','🚄',['thriller','action','heartbreaking','hype'],['Korean','Zombie','Survival'],'Blistering zombie train thriller packed with devastating emotional stakes.','linear-gradient(135deg,#334155,#dc2626)'],
  ['m127','Munjya','Aditya Sarpotdar','2024','Hindi','6.5','😈',['funny','thriller','happy','family'],['Bollywood','New','Horror-Comedy'],'A mischievous Konkani folk spirit sparks chaotic laughs and spooky fun.','linear-gradient(135deg,#15803d,#7c2d12)'],
  ['m128','Bhool Bhulaiyaa 3','Anees Bazmee','2024','Hindi','5.9','👻',['funny','happy','family','hype'],['Bollywood','New','Horror-Comedy'],'Rooh Baba returns with spooky mansion mayhem, punchlines, and festive energy.','linear-gradient(135deg,#7c2d12,#be123c)'],
  ['m129','Madgaon Express','Kunal Kemmu','2024','Hindi','7.0','🏖️',['funny','happy','adventure'],['Bollywood','New','Comedy'],'Three childhood buddies plan a dream Goa trip that spirals into pure madness.','linear-gradient(135deg,#0ea5e9,#f97316)'],
  ['m130','Crew','Rajesh A. Krishnan','2024','Hindi','6.1','✈️',['funny','happy','hype'],['Bollywood','New','Comedy'],'Three broke air hostesses stumble into a glittering gold-smuggling heist.','linear-gradient(135deg,#db2777,#f59e0b)'],
  ['m131','Khel Khel Mein','Mudassar Aziz','2024','Hindi','6.7','📱',['funny','happy','family','romantic'],['Bollywood','New','Comedy'],'One wedding-night game of unlocked phones turns a friends’ reunion upside down.','linear-gradient(135deg,#4f46e5,#ec4899)'],
  ['m132','Bad Newz','Anand Tiwari','2024','Hindi','5.4','🍼',['funny','happy','romantic'],['Bollywood','New','Comedy'],'A bizarre medical twist sparks a hilarious battle over fatherhood and romance.','linear-gradient(135deg,#f59e0b,#db2777)'],
  ['m133','Teri Baaton Mein Aisa Uljha Jiya','Amit Joshi','2024','Hindi','6.2','🤖',['funny','romantic','scifi','happy'],['Bollywood','New','Rom-Com'],'A robotics engineer falls head over heels for the perfect girl — who is a robot.','linear-gradient(135deg,#6366f1,#06b6d4)'],
  ['m134','Vicky Vidya Ka Woh Wala Video','Raaj Shaandilyaa','2024','Hindi','5.5','📼',['funny','happy','nostalgic'],['Bollywood','New','Comedy'],'A newlywed couple’s missing 90s VHS tape triggers total small-town panic.','linear-gradient(135deg,#ea580c,#9333ea)'],
  ['m135','Housefull 5','Tarun Mansukhani','2025','Hindi','6.3','🚢',['funny','happy','family'],['Bollywood','New','Comedy'],'Murder-mystery chaos meets slapstick madness aboard a luxury cruise ship.','linear-gradient(135deg,#0284c7,#facc15)'],
  ['m136','Jolly LLB 3','Subhash Kapoor','2025','Hindi','7.4','⚖️',['funny','happy','motivated','family'],['Bollywood','New','Comedy'],'Two rival Jolly lawyers clash in a witty, crowd-pleasing courtroom showdown.','linear-gradient(135deg,#15803d,#eab308)'],
  ['m137','Bhool Chuk Maaf','Karan Sharma','2025','Hindi','6.7','🔁',['funny','romantic','happy','family'],['Bollywood','New','Rom-Com'],'A groom gets trapped repeating the day before his wedding over and over.','linear-gradient(135deg,#f97316,#14b8a6)'],
  ['m138','Thama','Aditya Sarpotdar','2025','Hindi','6.9','🧛',['funny','thriller','romantic','hype'],['Bollywood','New','Horror-Comedy'],'A bloody funny supernatural romance inside the hit Maddock horror-comedy universe.','linear-gradient(135deg,#991b1b,#3b0764)']
];

const EXTRA_ANIME_DATA = [
  ['a37','Tokyo Ghoul','Shuhei Morita','2014','Global','7.8','🎭',['action','thriller','latenight','heartbreaking'],['Anime','Dark Fantasy','Action'],'A college student caught between humans and ghouls in a grim Tokyo night.','linear-gradient(135deg,#dc2626,#090d16)'],
  ['a38','Tokyo Revengers','Koichi Hatsumi','2021','Global','7.9','⏳',['action','motivated','heartbreaking','thriller'],['Anime','Time Travel','Action'],'Time-leaping back to middle school to save lost friends and rewrite fate.','linear-gradient(135deg,#334155,#ef4444)'],
  ['a39','Fire Force','Yuki Yase','2019','Global','7.7','🔥',['action','hype','funny','adventure'],['Anime','Action','Supernatural'],'Blazing firefights, insane sound design, and stylish shonen energy.','linear-gradient(135deg,#f97316,#1e293b)'],
  ['a40','Wind Breaker','Toshifumi Akai','2024','Global','7.8','💨',['action','hype','motivated'],['Anime','New','Action'],'Crisp street-brawl choreography and fierce brotherhood defending a town.','linear-gradient(135deg,#10b981,#1e293b)'],
  ['a41','Monster','Masayuki Kojima','2004','Global','8.7','🩺',['thriller','latenight','sad'],['Anime','Mystery','Psychological'],'A brilliant surgeon hunts the monstrous patient whose life he once saved.','linear-gradient(135deg,#334155,#0f172a)'],
  ['a42','Cowboy Bebop','Shinichiro Watanabe','1998','Global','8.9','🚀',['chill','latenight','action','scifi','nostalgic'],['Anime','Classic','Sci-Fi'],'Jazz-soaked space bounty hunters drifting coolly through loneliness.','linear-gradient(135deg,#1e3a8a,#f59e0b)'],
  ['a43','Samurai Champloo','Shinichiro Watanabe','2004','Global','8.5','🗡️',['action','chill','adventure','funny'],['Anime','Classic','Action'],'Hip-hop beats meet Edo-era swordplay on a stylish sunflower quest.','linear-gradient(135deg,#b45309,#0f766e)'],
  ['a44','Gintama','Shinji Takamatsu','2006','Global','8.7','🍓',['funny','happy','action','heartbreaking'],['Anime','Comedy','Classic'],'Unmatched fourth-wall comedy that suddenly hits with legendary arcs.','linear-gradient(135deg,#38bdf8,#f472b6)'],
  ['a45','Horimiya','Masashi Ishihama','2021','Global','8.1','🍰',['romantic','happy','chill','funny','stressed'],['Anime','Rom-Com','Wholesome'],'Warm, low-drama high-school romance filled with gentle laughs.','linear-gradient(135deg,#f472b6,#fbbf24)'],
  ['a46','Weathering With You','Makoto Shinkai','2019','Global','7.5','🌧️',['romantic','sad','heartbreaking','chill'],['Anime','Romance','Visuals'],'Rain-soaked neon Tokyo magic from the director of Your Name.','linear-gradient(135deg,#0284c7,#a855f7)'],
  ['a47','Howl\'s Moving Castle','Hayao Miyazaki','2004','Global','8.2','🏰',['adventure','romantic','chill','family','nostalgic'],['Anime','Ghibli','Fantasy'],'A magical walking castle, a dramatic wizard, and timeless warmth.','linear-gradient(135deg,#f59e0b,#38bdf8)'],
  ['a48','Grave of the Fireflies','Isao Takahata','1988','Global','8.5','🕯️',['heartbreaking','sad'],['Anime','Ghibli','Emotional'],'Two siblings fighting to survive — cinema’s most devastating anime film.','linear-gradient(135deg,#7c2d12,#1e293b)'],
  ['a49','Clannad: After Story','Tatsuya Ishihara','2008','Global','8.6','🍡',['heartbreaking','sad','romantic','family'],['Anime','Emotional','Classic'],'Grows from sweet school days into unforgettable family tears.','linear-gradient(135deg,#f472b6,#60a5fa)'],
  ['a50','Erased','Tomohiko Ito','2016','Global','8.4','❄️',['thriller','heartbreaking','latenight','nostalgic'],['Anime','Mystery','Time Travel'],'A man travels back 18 years to prevent a childhood classmate’s tragedy.','linear-gradient(135deg,#3b82f6,#0f172a)'],
  ['a51','The Promised Neverland','Mamoru Kanbe','2019','Global','8.2','🦉',['thriller','latenight','adventure'],['Anime','Mystery','Survival'],'Orphan kids uncover a chilling secret and plot a genius escape.','linear-gradient(135deg,#b45309,#18181b)'],
  ['a52','Parasyte: The Maxim','Kenichi Shimizu','2014','Global','8.3','👁️',['action','thriller','scifi','latenight'],['Anime','Sci-Fi','Thriller'],'An alien parasite takes over a teen’s hand in a razor-sharp survival saga.','linear-gradient(135deg,#0f766e,#18181b)'],
  ['a53','Re:ZERO','Masaharu Watanabe','2016','Global','8.1','🔄',['thriller','adventure','heartbreaking','latenight'],['Anime','Isekai','Fantasy'],'Return by Death turns a fantasy world into a harrowing psychological loop.','linear-gradient(135deg,#6366f1,#be185d)'],
  ['a54','Mushoku Tensei','Manabu Okamoto','2021','Global','8.3','📜',['adventure','motivated','heartbreaking'],['Anime','Isekai','Fantasy'],'Sweeping fantasy animation about getting a real second chance at life.','linear-gradient(135deg,#059669,#f59e0b)'],
  ['a55','That Time I Got Reincarnated as a Slime','Yasuhito Kikuchi','2018','Global','8.1','💧',['adventure','funny','chill','happy'],['Anime','Isekai','Fantasy'],'Cozy kingdom-building, OP powers, and feel-good fantasy fun.','linear-gradient(135deg,#06b6d4,#6366f1)'],
  ['a56','Sword Art Online','Tomohiko Ito','2012','Global','7.5','⚔️',['adventure','action','romantic','scifi'],['Anime','Isekai','Gaming'],'Trapped in a VRMMO where dying in the game means dying for real.','linear-gradient(135deg,#1d4ed8,#0f172a)'],
  ['a57','Overlord','Naoyuki Itou','2015','Global','7.7','💀',['action','adventure','latenight','hype'],['Anime','Isekai','Dark Fantasy'],'A max-level skeleton overlord plays 4D chess across a new world.','linear-gradient(135deg,#581c87,#090d16)'],
  ['a58','Mashle: Magic and Muscles','Tomoya Tanaka','2023','Global','7.6','🏋️',['funny','action','happy','hype'],['Anime','Comedy','Fantasy'],'Zero magic in a wizard school — solves literally every problem with muscles.','linear-gradient(135deg,#eab308,#1e293b)'],
  ['a59','The Apothecary Diaries','Norihiro Naganuma','2023','Global','8.6','🍵',['chill','thriller','funny','happy'],['Anime','Mystery','Historical'],'A sharp poison-obsessed apothecary solves royal court mysteries with wit.','linear-gradient(135deg,#10b981,#be185d)'],
  ['a60','Dungeon Meshi','Yoshihiro Miyajima','2024','Global','8.4','🍲',['adventure','funny','chill','happy'],['Anime','New','Fantasy'],'Adventurers cook monsters to survive a wild, hilarious dungeon quest.','linear-gradient(135deg,#ea580c,#16a34a)'],
  ['a61','Hell\'s Paradise','Kaori Makita','2023','Global','8.1','🌺',['action','adventure','thriller','hype'],['Anime','Action','Dark Fantasy'],'Death-row shinobi hunt an elixir of immortality on a deadly paradise island.','linear-gradient(135deg,#db2777,#0f766e)'],
  ['a62','Bungo Stray Dogs','Takuya Igarashi','2016','Global','7.8','📚',['action','thriller','funny','latenight'],['Anime','Mystery','Supernatural'],'Literary-named detectives battle mafia syndicates with wild abilities.','linear-gradient(135deg,#475569,#b45309)'],
  ['a63','Fairy Tail','Shinji Ishihira','2009','Global','7.9','✨',['adventure','funny','happy','action','nostalgic'],['Anime','Fantasy','Friendship'],'Loud, colorful magic guilds fueled by pure friendship and hype OST.','linear-gradient(135deg,#ef4444,#facc15)'],
  ['a64','Hajime no Ippo','Satoshi Nishimura','2000','Global','8.8','🥊',['motivated','hype','funny','action'],['Anime','Sports','Classic'],'A shy kid learns boxing and delivers anime’s purest workout motivation.','linear-gradient(135deg,#dc2626,#1e293b)'],
  ['a65','Kuroko\'s Basketball','Shunsuke Tada','2012','Global','8.2','🏀',['hype','motivated','action'],['Anime','Sports','Shonen'],'Flashy zone battles and intense basketball rivalries from tip-off to buzzer.','linear-gradient(135deg,#0284c7,#dc2626)'],
  ['a66','Slam Dunk','Nobutaka Nishizawa','1993','Global','8.7','🏀',['motivated','funny','nostalgic','happy'],['Anime','Sports','Classic'],'Iconic delinquent-turned-basketball legend full of heart and laughs.','linear-gradient(135deg,#dc2626,#f59e0b)'],
  ['a67','Psycho-Pass','Naoyoshi Shiotani','2012','Global','8.2','🔫',['scifi','thriller','latenight'],['Anime','Cyberpunk','Sci-Fi'],'A dystopian society judges crime before it happens with brain scans.','linear-gradient(135deg,#0f766e,#0f172a)'],
  ['a68','Neon Genesis Evangelion','Hideaki Anno','1995','Global','8.5','🤖',['scifi','latenight','heartbreaking','sad'],['Anime','Mecha','Classic'],'Giant mech battles collide with raw psychology and existential dread.','linear-gradient(135deg,#7c3aed,#16a34a)'],
  ['a69','Gurren Lagann','Hiroyuki Imaishi','2007','Global','8.3','🌀',['hype','motivated','action','adventure','scifi'],['Anime','Mecha','Hype'],'Pierce the heavens! Pure escalating adrenaline and unstoppable spirit.','linear-gradient(135deg,#dc2626,#facc15)'],
  ['a70','Akame ga Kill!','Tomoki Kobayashi','2014','Global','7.5','🗡️',['action','heartbreaking','thriller','hype'],['Anime','Action','Dark Fantasy'],'A ruthless squad of assassins faces brutal stakes where no one is safe.','linear-gradient(135deg,#991b1b,#18181b)'],
  ['a71','Dororo','Kazuhiro Furuhashi','2019','Global','8.2','⚔️',['action','adventure','heartbreaking'],['Anime','Historical','Dark Fantasy'],'A samurai fights demons to reclaim every piece of his stolen body.','linear-gradient(135deg,#334155,#b45309)'],
  ['a72','Bocchi the Rock!','Keiichiro Saito','2022','Global','8.5','🎸',['funny','chill','happy','stressed','motivated'],['Anime','Music','Comedy'],'Relatable social anxiety meets hilarious rock-band dreams and bangers.','linear-gradient(135deg,#ec4899,#facc15)'],
  ['a73','Oshi no Ko','Daisuke Hiramaki','2023','Global','8.3','⭐',['thriller','heartbreaking','latenight'],['Anime','Drama','Mystery'],'Glittering idol industry facade hiding razor-sharp revenge and mystery.','linear-gradient(135deg,#9333ea,#ec4899)'],
  ['a74','Assassination Classroom','Seiji Kishi','2015','Global','8.1','🌙',['funny','heartbreaking','motivated','happy'],['Anime','Comedy','School'],'Misfits must assassinate their beloved smiling yellow alien teacher.','linear-gradient(135deg,#facc15,#1e293b)'],
  ['a75','Kimi ni Todoke','Hiro Kaburagi','2009','Global','8.0','🌸',['romantic','chill','happy','stressed'],['Anime','Romance','Wholesome'],'Soft, shy, heart-warming first love that feels like a gentle spring breeze.','linear-gradient(135deg,#f472b6,#38bdf8)'],
  ['a76','Blue Box','Yuichiro Yano','2024','Global','8.1','🏸',['romantic','motivated','chill','happy'],['Anime','New','Sports'],'Sweet gym mornings, badminton dreams, and fluttering teenage crushes.','linear-gradient(135deg,#0ea5e9,#f472b6)'],
  ['a77','My Dress-Up Darling','Keisuke Shinohara','2022','Global','8.0','👗',['romantic','funny','chill','happy','stressed'],['Anime','Crunchyroll','Rom-Com'],'Cosplay passions spark one of Crunchyroll’s sweetest, funniest romances.','linear-gradient(135deg,#f472b6,#facc15)'],
  ['a78','Tomo-chan Is a Girl!','Hitoshi Nanba','2023','Global','7.7','🥊',['funny','romantic','happy','chill'],['Anime','Crunchyroll','Rom-Com'],'A tomboy tries to make her clueless best friend finally notice her.','linear-gradient(135deg,#ef4444,#f472b6)'],
  ['a79','The Fragrant Flower Blooms With Dignity','Miyuki Kuroki','2025','Global','8.6','🌸',['romantic','chill','happy','heartbreaking'],['Anime','Crunchyroll','New'],'Two teens from rival schools share cakes, kindness, and blooming love.','linear-gradient(135deg,#fb7185,#a78bfa)'],
  ['a80','The Summer Hikaru Died','Ryohei Takeshita','2025','Global','8.0','🌲',['thriller','latenight','heartbreaking'],['Anime','Crunchyroll','New'],'Eerie summer horror-mystery about losing your best friend to something else.','linear-gradient(135deg,#1e293b,#166534)'],
  ['a81','Witch Hat Atelier','Ayumu Watanabe','2026','Global','8.5','🪄',['adventure','chill','family','motivated'],['Anime','Crunchyroll','New'],'Breathtaking hand-drawn magic world where drawing spells opens wonder.','linear-gradient(135deg,#0d9488,#f59e0b)'],
  ['a82','Shangri-La Frontier','Toshiyuki Kubooka','2023','Global','8.1','🎮',['adventure','action','hype','funny'],['Anime','Crunchyroll','Gaming'],'A trash-game hunter conquers a legendary VR game with wild boss fights.','linear-gradient(135deg,#0ea5e9,#1e293b)'],
  ['a83','The Rising of the Shield Hero','Takao Abo','2019','Global','7.8','🛡️',['adventure','action','motivated','heartbreaking'],['Anime','Crunchyroll','Isekai'],'Betrayed and framed, the Shield Hero climbs back from zero with pure grit.','linear-gradient(135deg,#15803d,#334155)'],
  ['a84','Tower of God','Takashi Sano','2020','Global','7.5','🗼',['adventure','thriller','hype','latenight'],['Anime','Crunchyroll','Fantasy'],'Climb a mysterious tower of deadly tests, betrayals, and hidden powers.','linear-gradient(135deg,#f59e0b,#1e1b4b)'],
  ['a85','86 Eighty-Six','Toshimasa Ishii','2021','Global','8.3','🤖',['action','heartbreaking','scifi','motivated'],['Anime','Crunchyroll','Mecha'],'Heart-wrenching war drama about forgotten pilots fighting for dignity.','linear-gradient(135deg,#dc2626,#334155)'],
  ['a86','Ranking of Kings','Yosuke Hatta','2021','Global','8.5','👑',['adventure','heartbreaking','motivated','family'],['Anime','Crunchyroll','Heartwarming'],'A deaf, tiny prince proves courage matters more than brute strength.','linear-gradient(135deg,#eab308,#0ea5e9)'],
  ['a87','Zom 100: Bucket List of the Dead','Kazuki Kawagoe','2023','Global','7.8','🧟',['funny','adventure','happy','hype','action'],['Anime','Crunchyroll','Comedy'],'A zombie apocalypse finally frees an overworked guy to live his dream list.','linear-gradient(135deg,#ec4899,#22c55e)'],
  ['a88','Buddy Daddies','Yoshiyuki Asai','2023','Global','8.0','👶',['funny','family','happy','action','chill'],['Anime','Crunchyroll','Wholesome'],'Two slick hitmen accidentally end up raising a joyful little girl.','linear-gradient(135deg,#f97316,#38bdf8)'],
  ['a89','Skip and Loafer','Kotomi Deai','2023','Global','8.2','🌷',['chill','stressed','happy','romantic','funny'],['Anime','Crunchyroll','Wholesome'],'Gentle small-town optimism meets Tokyo high school — pure warm comfort.','linear-gradient(135deg,#34d399,#f472b6)'],
  ['a90','Tsukimichi: Moonlit Fantasy','Shinji Ishihira','2021','Global','7.7','🌙',['adventure','funny','action','chill'],['Anime','Crunchyroll','Isekai'],'An underestimated hero builds a quirky monster nation with OP magic.','linear-gradient(135deg,#6366f1,#06b6d4)'],
  ['a91','JoJo\'s Bizarre Adventure','Naokatsu Tsuda','2012','Global','8.5','⭐',['action','hype','funny','adventure'],['Anime','Action','Meme'],'Over-the-top poses, genius Stand battles, and pure unforgettable swagger.','linear-gradient(135deg,#9333ea,#f59e0b)'],
  ['a92','Berserk','Naohito Takahashi','1997','Global','8.7','🗡️',['action','heartbreaking','latenight','thriller'],['Anime','Dark Fantasy','Classic'],'Brutal, tragic medieval brotherhood anchored by Guts’ giant sword.','linear-gradient(135deg,#7f1d1d,#090d16)'],
  ['a93','Fate/Zero','Ei Aoki','2011','Global','8.3','🏆',['action','thriller','latenight','heartbreaking'],['Anime','Fantasy','Action'],'Seven legendary heroes clash in a razor-sharp dark battle royale.','linear-gradient(135deg,#1e3a8a,#b45309)'],
  ['a94','Fate/stay night: Unlimited Blade Works','Takahiro Miura','2014','Global','8.0','⚔️',['action','hype','romantic','adventure'],['Anime','Fantasy','Visuals'],'Peak ufotable swordplay and dazzling magical duels.','linear-gradient(135deg,#dc2626,#1e293b)'],
  ['a95','Soul Eater','Takuya Igarashi','2008','Global','7.8','🎃',['action','funny','adventure','hype'],['Anime','Supernatural','Classic'],'Stylish Halloween aesthetics, scythe duels, and sharp comedic energy.','linear-gradient(135deg,#eab308,#18181b)'],
  ['a96','Yu Yu Hakusho','Noriyuki Abe','1992','Global','8.5','👻',['action','funny','adventure','nostalgic','hype'],['Anime','Classic','Shonen'],'A rebellious teen becomes a Spirit Detective in iconic 90s tournament arcs.','linear-gradient(135deg,#16a34a,#0f172a)'],
  ['a97','Inuyasha','Masashi Ikeda','2000','Global','7.9','💎',['adventure','romantic','nostalgic','action'],['Anime','Classic','Fantasy'],'Feudal Japan demon hunts, timeless OST, and nostalgic after-school warmth.','linear-gradient(135deg,#dc2626,#f472b6)'],
  ['a98','Blue Exorcist','Tensai Okamura','2011','Global','7.5','🔥',['action','adventure','hype','funny'],['Anime','Supernatural','Shonen'],'The son of Satan enrolls in exorcist school to defy his own fate.','linear-gradient(135deg,#2563eb,#090d16)'],
  ['a99','Noragami','Kotaro Tamura','2014','Global','7.9','⛩️',['action','funny','adventure','heartbreaking'],['Anime','Supernatural','Comedy'],'A broke delivery god chasing five-yen coins and a real shrine.','linear-gradient(135deg,#0284c7,#334155)'],
  ['a100','Gachiakuta','Fumihiko Suganuma','2025','Global','8.1','🛠️',['action','hype','adventure','latenight'],['Anime','New','Dark Fantasy'],'Gritty punk-style art and fierce battles rising from a literal trash abyss.','linear-gradient(135deg,#ea580c,#18181b)'],
  ['a101','Pluto','Toshio Kawaguchi','2023','Global','8.1','🤖',['scifi','thriller','heartbreaking','latenight'],['Anime','Sci-Fi','Mystery'],'Thoughtful, cinematic murder mystery about robots, grief, and war.','linear-gradient(135deg,#334155,#0ea5e9)'],
  ['a102','Odd Taxi','Baku Kinoshita','2021','Global','8.7','🚕',['thriller','funny','latenight','chill'],['Anime','Mystery','Crime'],'A deadpan walrus taxi driver gets tangled in a razor-sharp Tokyo mystery.','linear-gradient(135deg,#f59e0b,#334155)'],
  ['a103','Summertime Rendering','Ayumu Watanabe','2022','Global','8.4','🏝️',['thriller','action','latenight','scifi'],['Anime','Mystery','Time Loop'],'Sunlit island dread collides with relentless time-loop shadow monsters.','linear-gradient(135deg,#0ea5e9,#dc2626)'],
  ['a104','Link Click','Haolin Li','2021','Global','8.6','📸',['thriller','heartbreaking','scifi','latenight'],['Anime','Time Travel','Mystery'],'Two friends dive into photos to fix past regrets — with brutal emotional twists.','linear-gradient(135deg,#4f46e5,#f43f5e)'],
  ['a105','Heavenly Delusion','Hirotaka Mori','2023','Global','8.2','🌆',['scifi','thriller','adventure','latenight'],['Anime','Sci-Fi','Mystery'],'Post-apocalyptic road trip paired with haunting sci-fi clues.','linear-gradient(135deg,#0d9488,#1e293b)'],
  ['a106','Terror in Resonance','Shinichiro Watanabe','2014','Global','7.8','💣',['thriller','latenight','sad','heartbreaking'],['Anime','Mystery','Psychological'],'Moody Tokyo cat-and-mouse thriller driven by riddles and soaring music.','linear-gradient(135deg,#475569,#0284c7)'],
  ['a107','Devilman Crybaby','Masaaki Yuasa','2018','Global','7.7','😈',['action','heartbreaking','latenight','thriller'],['Anime','Dark','Psychological'],'Psychedelic, devastating ride through humanity’s darkest impulses.','linear-gradient(135deg,#dc2626,#4c1d95)'],
  ['a108','Trigun Stampede','Kenji Muto','2023','Global','7.8','🔫',['scifi','action','adventure','heartbreaking'],['Anime','Sci-Fi','Western'],'Dazzling desert gunfights with a pacifist legend carrying heavy scars.','linear-gradient(135deg,#f97316,#78350f)'],
  ['a109','Fruits Basket','Yoshihide Ibata','2019','Global','8.6','🍙',['heartbreaking','romantic','family','chill','sad'],['Anime','Emotional','Romance'],'Healing warmth, zodiac curses, and deeply moving family forgiveness.','linear-gradient(135deg,#f472b6,#34d399)'],
  ['a110','Rascal Does Not Dream of Bunny Girl Senpai','Soichi Masui','2018','Global','8.1','🐇',['romantic','heartbreaking','funny','scifi','chill'],['Anime','Romance','Mystery'],'Witty banter and emotional supernatural mysteries about teenage insecurities.','linear-gradient(135deg,#6366f1,#ec4899)'],
  ['a111','Toradora!','Tatsuyuki Nagai','2008','Global','8.0','🐯',['romantic','funny','heartbreaking','nostalgic'],['Anime','Rom-Com','Classic'],'Two unlikely wingmen team up — and spark an unforgettable love story.','linear-gradient(135deg,#f97316,#f472b6)'],
  ['a112','Wotakoi: Love Is Hard for Otaku','Yoshimasa Hiraike','2018','Global','7.9','🎮',['funny','romantic','chill','happy','stressed'],['Anime','Rom-Com','Office'],'Cozy adult office romance packed with relatable anime and gaming humor.','linear-gradient(135deg,#38bdf8,#f472b6)'],
  ['a113','March Comes in Like a Lion','Akiyuki Shinbo','2016','Global','8.4','♟️',['heartbreaking','sad','chill','motivated','stressed'],['Anime','Healing','Drama'],'Quiet shogi prodigy slowly finds warmth, family, and reason to keep going.','linear-gradient(135deg,#60a5fa,#fbbf24)'],
  ['a114','Barakamon','Masaki Tachibana','2014','Global','8.3','🖌️',['chill','stressed','funny','happy','family'],['Anime','Slice of Life','Comfort'],'Pure island therapy, belly laughs, and rediscovering your creative spark.','linear-gradient(135deg,#2dd4bf,#facc15)'],
  ['a115','Nichijou','Tatsuya Ishihara','2011','Global','8.4','🤖',['funny','happy','chill','stressed'],['Anime','Comedy','Absurd'],'Ordinary high school days turned into absurdly animated comedy gold.','linear-gradient(135deg,#facc15,#38bdf8)'],
  ['a116','Grand Blue','Shinji Takamatsu','2018','Global','8.4','🤿',['funny','happy','chill','adventure'],['Anime','Comedy','College'],'Scuba diving club chaos that delivers non-stop peak comedy.','linear-gradient(135deg,#0284c7,#22d3ee)'],
  ['a117','The Disastrous Life of Saiki K.','Hiroaki Sakurai','2016','Global','8.4','👓',['funny','happy','chill','stressed'],['Anime','Comedy','Psychic'],'An OP psychic teen just wants peace — hilarious rapid-fire punchlines.','linear-gradient(135deg,#ec4899,#22c55e)'],
  ['a118','A Sign of Affection','Yuta Murano','2024','Global','8.0','🫶',['romantic','chill','happy','stressed'],['Anime','New','Romance'],'Soft, breathtakingly sweet romance overflowing with warmth and respect.','linear-gradient(135deg,#fb7185,#60a5fa)'],
  ['a119','Makeine: Too Many Losing Heroines!','Shotaro Kitamura','2024','Global','8.0','🥤',['funny','romantic','happy','chill'],['Anime','New','Rom-Com'],'Sharp, sparkling animation and hilarious warmth following rejected crushes.','linear-gradient(135deg,#06b6d4,#f472b6)'],
  ['a120','KonoSuba','Takaomi Kanasaki','2016','Global','8.1','💥',['funny','adventure','happy','hype'],['Anime','Isekai','Comedy'],'The most chaotic, useless fantasy party in anime — guaranteed laughs.','linear-gradient(135deg,#f59e0b,#ef4444)']
];

EXTRA_MOVIES_DATA.forEach(([id, title, creator, year, language, rating, emoji, moods, tags, desc, gradient]) => {
  RECOMMENDATIONS.push({ id, type: 'movie', title, creator, year, language, rating, emoji, moods, tags, desc, gradient });
});

EXTRA_ANIME_DATA.forEach(([id, title, creator, year, language, rating, emoji, moods, tags, desc, gradient]) => {
  RECOMMENDATIONS.push({ id, type: 'anime', title, creator, year, language, rating, emoji, moods, tags, desc, gradient });
});

const EXTRA_SONGS_DATA = [
  // Hindi Bollywood & Indie Hits
  ['s22','Kesariya','Arijit Singh, Pritam','2022','Hindi','4.9','🧡',['romantic','happy','chill'],['Bollywood','Love','Melody'],'Warm golden romance anthem made for sunsets and long drives.','linear-gradient(135deg,#f97316,#f472b6)'],
  ['s23','Tum Hi Ho','Arijit Singh','2013','Hindi','5.0','🌧️',['romantic','sad','heartbreaking','latenight'],['Bollywood','Classic','Soulful'],'The defining Hindi love ballad that hits straight in the soul every single time.','linear-gradient(135deg,#3b82f6,#1e1b4b)'],
  ['s24','Apna Bana Le','Arijit Singh, Sachin-Jigar','2022','Hindi','4.9','💖',['romantic','chill','latenight'],['Bollywood','Love','Soft'],'Tender, dreamlike vocals crafted for quiet late-night headphones.','linear-gradient(135deg,#ec4899,#6366f1)'],
  ['s25','Satranga','Arijit Singh','2023','Hindi','4.9','🎨',['romantic','heartbreaking','sad'],['Bollywood','Emotional','Melody'],'Deep, soaring heartbreak-romance overflowing with raw feeling.','linear-gradient(135deg,#dc2626,#8b5cf6)'],
  ['s26','Ve Kamleya','Arijit Singh, Shreya Ghoshal','2023','Hindi','4.8','🌹',['romantic','heartbreaking','nostalgic'],['Bollywood','Love','Soulful'],'Lush orchestral melody packed with yearning and timeless warmth.','linear-gradient(135deg,#e11d48,#f59e0b)'],
  ['s27','Sajni','Arijit Singh','2024','Hindi','4.9','💌',['romantic','sad','chill','latenight'],['Bollywood','New','Soft'],'Simple, aching, and effortlessly soothing — instant repeat material.','linear-gradient(135deg,#60a5fa,#ec4899)'],
  ['s28','Aaj Ki Raat','Madhubanti Bagchi, Divya Kumar','2024','Hindi','4.7','💃',['hype','happy','funny'],['Bollywood','New','Dance'],'High-energy Stree 2 party banger that owns every dance floor.','linear-gradient(135deg,#f43f5e,#facc15)'],
  ['s29','Tauba Tauba','Karan Aujla','2024','Hindi','4.8','🕺',['hype','happy','funny'],['Bollywood','New','Party'],'Effortless groove and slick hook built for weekend vibes.','linear-gradient(135deg,#eab308,#dc2626)'],
  ['s30','Chaiyya Chaiyya','Sukhwinder Singh, Sapna Awasthi','1998','Hindi','5.0','🚂',['happy','hype','nostalgic','adventure'],['Bollywood','Classic','Dance'],'A.R. Rahman’s unbeatable train-top anthem of pure ecstatic joy.','linear-gradient(135deg,#ea580c,#15803d)'],
  ['s31','Kun Faya Kun','A.R. Rahman, Javed Ali, Mohit Chauhan','2011','Hindi','5.0','🕌',['stressed','chill','latenight','sad'],['Bollywood','Spiritual','Peaceful'],'Pure soul therapy that quiets noise and fills the room with peace.','linear-gradient(135deg,#0f766e,#1e3a8a)'],
  ['s32','Kabira','Tochi Raina, Rekha Bhardwaj','2013','Hindi','4.9','🍂',['heartbreaking','sad','nostalgic','chill'],['Bollywood','Soulful','Acoustic'],'Bittersweet wedding nostalgia and soaring emotional magic.','linear-gradient(135deg,#b45309,#475569)'],
  ['s33','Tujhe Kitna Chahne Lage','Arijit Singh','2019','Hindi','4.8','💔',['heartbreaking','sad','romantic'],['Bollywood','Heartbreak','Ballad'],'Heavy, passionate longing for late-night quiet reflection.','linear-gradient(135deg,#1d4ed8,#090d16)'],
  ['s34','Phir Le Aya Dil','Arijit Singh','2012','Hindi','4.9','🌙',['heartbreaking','sad','latenight','nostalgic'],['Bollywood','Ghazal','Deep'],'Hauntingly delicate melody crafted for midnight solitude.','linear-gradient(135deg,#4c1d95,#1e293b)'],
  ['s35','Jo Tum Mere Ho','Anuv Jain','2024','Hindi','4.9','🎸',['romantic','chill','stressed','sad'],['Indie','New','Acoustic'],'Soft acoustic confession that feels like warm rain on a window.','linear-gradient(135deg,#2dd4bf,#818cf8)'],
  ['s36','Baarishein','Anuv Jain','2018','Hindi','4.8','🌧️',['sad','heartbreaking','chill','latenight'],['Indie','Acoustic','Soft'],'Tender indie classic made for rainy evenings and quiet memories.','linear-gradient(135deg,#64748b,#38bdf8)'],
  ['s37','Choo Lo','The Local Train','2015','Hindi','4.9','🎸',['heartbreaking','sad','nostalgic','motivated'],['Indie','Rock','Emotional'],'Soaring indie-rock anthem that feels like shouting into the night sky.','linear-gradient(135deg,#dc2626,#334155)'],
  ['s38','Aaoge Tum Kabhi','The Local Train','2015','Hindi','4.8','🌌',['sad','heartbreaking','latenight'],['Indie','Rock','Soulful'],'Raw longing and thunderous guitars for emotional 2 AM drives.','linear-gradient(135deg,#334155,#6366f1)'],
  ['s39','Shayad','Arijit Singh','2020','Hindi','4.8','✨',['romantic','chill','sad','nostalgic'],['Bollywood','Love','Melody'],'Sweet, wistful melody about quiet crushes and missed moments.','linear-gradient(135deg,#f472b6,#60a5fa)'],
  ['s40','Lakshya Title Track','Shankar Mahadevan','2004','Hindi','4.9','🎯',['motivated','hype','nostalgic'],['Bollywood','Workout','Inspiring'],'Instant focus and goosebumps when you need to lock in and win.','linear-gradient(135deg,#16a34a,#0ea5e9)'],
  ['s41','Aarambh Hai Prachand','Piyush Mishra','2009','Hindi','4.9','🔥',['hype','motivated','action'],['Bollywood','Power','Gym'],'Fierce, roaring war-cry energy for max gym and grind sessions.','linear-gradient(135deg,#b91c1c,#f59e0b)'],
  ['s42','Sultan Title Track','Sukhwinder Singh, Shadab Faridi','2016','Hindi','4.8','🥊',['motivated','hype','action'],['Bollywood','Workout','Gym'],'Unstoppable underdog energy built for lifting heavy and chasing goals.','linear-gradient(135deg,#ea580c,#18181b)'],
  ['s43','Ghungroo','Arijit Singh, Shilpa Rao','2019','Hindi','4.8','🏖️',['happy','hype','chill'],['Bollywood','Dance','Summer'],'Breezy beach groove and effortless infectious rhythm.','linear-gradient(135deg,#06b6d4,#facc15)'],
  ['s44','Gallan Goodiyaan','Yashita Sharma, Shankar Mahadevan','2015','Hindi','4.8','🎉',['happy','funny','family','hype'],['Bollywood','Party','Dance'],'Pure chaotic family-party joy that lifts any room in seconds.','linear-gradient(135deg,#f59e0b,#ec4899)'],
  ['s45','Pehli Nazar Mein','Atif Aslam','2008','Hindi','4.9','💘',['romantic','nostalgic','chill'],['Bollywood','Classic','Love'],'Timeless Atif Aslam sweetness straight out of late-2000s nostalgia.','linear-gradient(135deg,#ec4899,#3b82f6)'],

  // Punjabi & Desi Urban Hits
  ['s46','Softly','Karan Aujla','2023','Punjabi','4.8','✨',['chill','romantic','hype','happy'],['Punjabi','Groovy','Vibe'],'Smooth modern Punjabi groove built for late drives and chill nights.','linear-gradient(135deg,#8b5cf6,#ec4899)'],
  ['s47','Brown Munde','AP Dhillon, Gurinder Gill','2020','Punjabi','4.8','🔥',['hype','motivated','latenight'],['Punjabi','Trap','Anthem'],'Swagger-packed anthem that turned into a global vibe instantly.','linear-gradient(135deg,#f59e0b,#18181b)'],
  ['s48','Lemonade','Diljit Dosanjh','2022','Punjabi','4.8','🍋',['happy','chill','hype'],['Punjabi','Pop','Upbeat'],'Crisp, sunny, feel-good Diljit energy with addictive bounce.','linear-gradient(135deg,#facc15,#16a34a)'],
  ['s49','Kinni Kinni','Diljit Dosanjh','2023','Punjabi','4.8','🌙',['chill','romantic','happy'],['Punjabi','Vibe','Melody'],'Silky beats and warm charm perfect for evening cruises.','linear-gradient(135deg,#06b6d4,#a855f7)'],
  ['s50','Cheques','Shubh','2023','Punjabi','4.8','💎',['hype','latenight','motivated'],['Punjabi','Trap','Drive'],'Ice-cold bassline made for windows-down midnight city drives.','linear-gradient(135deg,#334155,#0ea5e9)'],
  ['s51','Elevated','Shubh','2021','Punjabi','4.8','🚘',['hype','latenight','chill'],['Punjabi','Trap','Vibe'],'Minimal, hypnotic beat dripping with confident night-drive swagger.','linear-gradient(135deg,#6366f1,#090d16)'],
  ['s52','With You','AP Dhillon','2023','Punjabi','4.7','💕',['romantic','chill','happy'],['Punjabi','Love','Pop'],'Sweet, breezy modern romance anthem with crisp acoustic flow.','linear-gradient(135deg,#fb7185,#f59e0b)'],

  // English Global Hits
  ['s53','Starboy','The Weeknd, Daft Punk','2016','English','4.9','⚡',['hype','latenight','action'],['Pop','Synth','Drive'],'Sleek, nocturnal synth-pop drip built for glowing city streets.','linear-gradient(135deg,#dc2626,#1e1b4b)'],
  ['s54','Die With A Smile','Lady Gaga, Bruno Mars','2024','English','4.9','💫',['romantic','heartbreaking','sad'],['Pop','New','Ballad'],'Powerhouse retro duet brimming with timeless heartbreak and devotion.','linear-gradient(135deg,#2563eb,#ec4899)'],
  ['s55','Birds of a Feather','Billie Eilish','2024','English','4.9','🕊️',['happy','romantic','chill'],['Pop','New','Indie'],'Warm, glowing indie-pop love song that feels like effortless sunshine.','linear-gradient(135deg,#34d399,#38bdf8)'],
  ['s56','Heat Waves','Glass Animals','2020','English','4.8','🌅',['chill','sad','nostalgic','latenight'],['Indie','Pop','Vibe'],'Hazy late-night nostalgia pulsing with dreamy summer synths.','linear-gradient(135deg,#f97316,#7c3aed)'],
  ['s57','Believer','Imagine Dragons','2017','English','4.8','💥',['motivated','hype','action'],['Rock','Workout','Gym'],'Thunderous drums built to smash workouts, deadlines, and doubts.','linear-gradient(135deg,#ef4444,#0f172a)'],
  ['s58','Hall of Fame','The Script, will.i.am','2012','English','4.8','🏆',['motivated','happy','hype'],['Pop','Inspiring','Classic'],'Classic rise-up anthem for chasing big dreams without fear.','linear-gradient(135deg,#10b981,#f59e0b)'],
  ['s59','Someone Like You','Adele','2011','English','4.9','🎹',['heartbreaking','sad','latenight'],['Ballad','Emotional','Classic'],'Raw piano and shattering vocals for the deepest quiet cries.','linear-gradient(135deg,#475569,#1e3a8a)'],
  ['s60','Counting Stars','OneRepublic','2013','English','4.8','⭐',['happy','motivated','chill','nostalgic'],['Pop','Upbeat','Classic'],'Driving rhythm and hopeful energy for open roads and bright mornings.','linear-gradient(135deg,#0284c7,#facc15)'],
  ['s61','Sweater Weather','The Neighbourhood','2013','English','4.9','🧥',['chill','latenight','nostalgic','romantic'],['Indie','Rock','Vibe'],'Moody, cozy alternative groove made for cool nights and headphones.','linear-gradient(135deg,#334155,#6366f1)']
];

EXTRA_SONGS_DATA.forEach(([id, title, creator, year, language, rating, emoji, moods, tags, desc, gradient]) => {
  RECOMMENDATIONS.push({ id, type: 'song', title, creator, year, language, rating, emoji, moods, tags, desc, gradient });
});

// Separate language/audio options for each content type
const LANGUAGE_OPTIONS_BY_TYPE = {
  all: [
    { value: 'all', label: 'All Languages' },
    { value: 'English', label: 'Hollywood (English)' },
    { value: 'HollywoodHindi', label: 'Hollywood (Hindi Dubbed)' },
    { value: 'Hindi', label: 'Bollywood (Hindi)' },
    { value: 'South', label: 'South Indian' },
    { value: 'Punjabi', label: 'Punjabi / Indie' },
    { value: 'Global', label: 'Korean / Japanese / Global' }
  ],
  movie: [
    { value: 'all', label: 'All Movie Languages' },
    { value: 'English', label: 'Hollywood (English)' },
    { value: 'HollywoodHindi', label: 'Hollywood (Hindi Dubbed)' },
    { value: 'Hindi', label: 'Bollywood (Hindi)' },
    { value: 'South', label: 'South Indian' },
    { value: 'Global', label: 'Korean / Global' }
  ],
  song: [
    { value: 'all', label: 'All Song Languages' },
    { value: 'Hindi', label: 'Hindi Songs' },
    { value: 'English', label: 'English Songs' },
    { value: 'Punjabi', label: 'Punjabi / Indie' }
  ],
  anime: [
    { value: 'all', label: 'All Anime Audio' },
    { value: 'Japanese', label: 'Japanese (Subbed)' },
    { value: 'AnimeHindi', label: 'Hindi Dubbed (Verified)' },
    { value: 'AnimeEnglish', label: 'English Dubbed' }
  ],
  kdrama: [
    { value: 'all', label: 'All K-Drama Audio' },
    { value: 'Korean', label: 'Korean (Original)' },
    { value: 'KdramaHindi', label: 'Hindi Dubbed (Verified)' },
    { value: 'KdramaEnglish', label: 'English Dubbed' }
  ]
};

function syncLanguageOptions(preferredValue) {
  const options = LANGUAGE_OPTIONS_BY_TYPE[state.type] || LANGUAGE_OPTIONS_BY_TYPE.all;
  languageFilter.innerHTML = options
    .map(opt => `<option value="${opt.value}">${opt.label}</option>`)
    .join('');

  const candidate = preferredValue !== undefined ? preferredValue : state.language;
  const isValid = options.some(opt => opt.value === candidate);
  state.language = isValid ? candidate : 'all';
  languageFilter.value = state.language;
}

// Strictly verified Anime with official Hindi dub availability in India
// (Excludes shows like Kimi ni Todoke, Monster, Clannad, Bocchi the Rock!, etc. with no official Hindi dub)
const ANIME_HINDI_DUB_IDS = new Set([
  'a1', 'a2', 'a3', 'a5', 'a7', 'a8', 'a11', 'a12', 'a13',
  'a17', 'a18', 'a19', 'a20', 'a21', 'a22', 'a23', 'a24',
  'a25', 'a26', 'a27', 'a36', 'a39', 'a55', 'a58', 'a60',
  'a77', 'a78', 'a82', 'a83', 'a84', 'a86', 'a87', 'a88', 'a90'
]);

// Strictly verified K-Dramas with official Hindi dub availability in India
const KDRAMA_HINDI_DUB_IDS = new Set([
  'k1', 'k2', 'k3', 'k4', 'k6', 'k7', 'k8', 'k9', 'k10', 'k11', 'k12'
]);

// Hollywood movies widely available with Hindi dubbed audio
const HINDI_DUBBED_IDS = new Set([
  'm9', 'm15', 'm17', 'm22', 'm23',
  'm26', 'm27', 'm28', 'm29', 'm30', 'm31', 'm32', 'm35',
  'm36', 'm37', 'm38', 'm39', 'm40', 'm41', 'm42',
  'm43', 'm44', 'm45', 'm46', 'm47', 'm48', 'm49', 'm50',
  'm51', 'm55', 'm56', 'm57', 'm58', 'm60',
  'm77', 'm78', 'm79', 'm80', 'm81', 'm82', 'm83', 'm84',
  'm88', 'm89', 'm90', 'm91', 'm92', 'm93', 'm94', 'm98',
  'm99', 'm101', 'm102', 'm103', 'm104', 'm109', 'm110',
  'm111', 'm112', 'm113', 'm115', 'm116', 'm117'
]);

// Automatically enrich items with extra mood categories (Heartbreaking, Funny, Action, Adventure, Thriller, Sci-Fi, Nostalgic, Family)
const EXTRA_MOOD_BY_TAG = {
  comedy: 'funny',
  'action-comedy': 'funny',
  'horror-comedy': 'funny',
  'dark comedy': 'funny',
  quirky: 'funny',
  witty: 'funny',
  action: 'action',
  mass: 'action',
  spy: 'action',
  superhero: 'action',
  marvel: 'action',
  brutal: 'action',
  adventure: 'adventure',
  'road trip': 'adventure',
  travel: 'adventure',
  fantasy: 'adventure',
  survival: 'adventure',
  epic: 'adventure',
  heartbreak: 'heartbreaking',
  emotional: 'heartbreaking',
  soulful: 'heartbreaking',
  poetic: 'heartbreaking',
  thriller: 'thriller',
  mystery: 'thriller',
  twist: 'thriller',
  crime: 'thriller',
  'sci-fi': 'scifi',
  cyberpunk: 'scifi',
  'mind-bending': 'scifi',
  classic: 'nostalgic',
  nostalgia: 'nostalgic',
  vintage: 'nostalgic',
  hostel: 'nostalgic',
  college: 'nostalgic',
  family: 'family',
  pixar: 'family',
  animation: 'family',
  animated: 'family',
  wholesome: 'family',
  ghibli: 'family',
  heartwarming: 'family'
};

const EXTRA_MOOD_IDS = {
  heartbreaking: ['m6', 'm7', 'm8', 'm9', 'm20', 'm21', 'm24', 'm29', 'm46', 'm54', 'm59', 'm60', 'm63', 'm69', 'm73', 'm75', 's5', 's6', 's7', 's8', 's20'],
  funny: ['m2', 'm4', 'm5', 'm12', 'm13', 'm27', 'm28', 'm32', 'm40', 'm55', 'm57', 'm61', 'm62', 'm68', 's3'],
  action: ['m15', 'm16', 'm17', 'm18', 'm26', 'm27', 'm30', 'm31', 'm32', 'm36', 'm37', 'm39', 'm41', 'm45', 'm48', 'm49', 'm50', 'm64', 'm65', 'm66', 'm71'],
  adventure: ['m1', 'm3', 'm10', 'm13', 'm14', 'm22', 'm26', 'm29', 'm35', 'm42', 'm44', 'm49', 'm51', 'm66', 'm67', 'm76', 's1', 's11'],
  thriller: ['m18', 'm37', 'm38', 'm44', 'm45', 'm50', 'm55', 'm58', 'm64', 'm67', 'm69', 'm70', 'm74'],
  scifi: ['m15', 'm22', 'm23', 'm26', 'm29', 'm40', 'm44', 'm51', 'm59', 'm66'],
  nostalgic: ['m1', 'm2', 'm4', 'm8', 'm10', 'm14', 'm19', 'm21', 'm25', 'm46', 'm47', 'm54', 'm60', 's1', 's5', 's6', 's11', 's15', 's20'],
  family: ['m2', 'm6', 'm13', 'm14', 'm28', 'm29', 'm35', 'm42', 'm47', 'm56', 'm57', 'm60', 'm61', 'm72', 'm76']
};

RECOMMENDATIONS.forEach(item => {
  const moodSet = new Set(item.moods);
  item.tags.forEach(tag => {
    const mapped = EXTRA_MOOD_BY_TAG[tag.toLowerCase()];
    if (mapped) moodSet.add(mapped);
  });
  Object.entries(EXTRA_MOOD_IDS).forEach(([moodId, ids]) => {
    if (ids.includes(item.id)) moodSet.add(moodId);
  });
  item.moods = Array.from(moodSet);
});
const cardsGrid = document.getElementById('cardsGrid');
const loadMoreWrap = document.getElementById('loadMoreWrap');
const loadMoreMeta = document.getElementById('loadMoreMeta');
const loadMoreMoviesBtn = document.getElementById('loadMoreMoviesBtn');
const loadMoreSongsBtn = document.getElementById('loadMoreSongsBtn');
const loadMoreAnimeBtn = document.getElementById('loadMoreAnimeBtn');
const omdbKeyBtn = document.getElementById('omdbKeyBtn');
const resultsCount = document.getElementById('resultsCount');
const emptyState = document.getElementById('emptyState');
const refreshTopBtn = document.getElementById('refreshTopBtn');
const refreshBottomBtn = document.getElementById('refreshBottomBtn');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const emptyResetBtn = document.getElementById('emptyResetBtn');
const searchInput = document.getElementById('searchInput');
const languageFilter = document.getElementById('languageFilter');
const sortFilter = document.getElementById('sortFilter');
const tabs = document.querySelectorAll('.tab');
const surpriseBtn = document.getElementById('surpriseBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const spotlightSection = document.getElementById('spotlightSection');
const openSavedBtn = document.getElementById('openSavedBtn');
const closeSavedBtn = document.getElementById('closeSavedBtn');
const savedDrawer = document.getElementById('savedDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const savedList = document.getElementById('savedList');
const savedCount = document.getElementById('savedCount');
const clearSavedBtn = document.getElementById('clearSavedBtn');
const toast = document.getElementById('toast');

let toastTimer = null;

// Helpers
function loadSavedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function loadLastTopIds() {
  try {
    const raw = localStorage.getItem(LAST_TOP_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLastTopIds(ids) {
  try {
    localStorage.setItem(LAST_TOP_KEY, JSON.stringify(ids.slice(0, 12)));
  } catch {
    // ignore storage errors
  }
}

function buildFreshOrder() {
  const allIds = RECOMMENDATIONS.map(item => item.id);
  const lastTop = new Set(loadLastTopIds());
  const freshIds = shuffleArray(allIds.filter(id => !lastTop.has(id)));
  const previousTopIds = shuffleArray(allIds.filter(id => lastTop.has(id)));
  return [...freshIds, ...previousTopIds];
}

function saveSavedIds() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedIds));
  } catch {
    // ignore storage errors
  }
}

function loadCoverCache() {
  try {
    const raw = localStorage.getItem(COVER_CACHE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

const ANILIST_ENDPOINT = 'https://graphql.anilist.co';
const MOOD_TO_ANILIST_GENRE = {
  action: 'Action',
  adventure: 'Adventure',
  funny: 'Comedy',
  heartbreaking: 'Drama',
  sad: 'Drama',
  romantic: 'Romance',
  scifi: 'Sci-Fi',
  thriller: 'Thriller',
  chill: 'Slice of Life',
  stressed: 'Slice of Life',
  happy: 'Comedy',
  motivated: 'Sports',
  hype: 'Action',
  latenight: 'Mystery',
  nostalgic: 'Slice of Life',
  family: 'Fantasy'
};

const anilistState = {
  page: 1,
  key: '',
  hasNextPage: true,
  loading: false,
  loadedCount: 0
};

function getAniListQueryKey() {
  return `${state.mood || 'all'}|${state.sort}|${state.search.trim().toLowerCase()}`;
}

const OMDB_KEY_STORAGE = 'vibepick_omdb_key_v1';
const DEFAULT_OMDB_KEY = '';
const omdbState = {
  page: 1,
  seedIdx: 0,
  key: '',
  loading: false,
  loadedCount: 0,
  lastError: ''
};

const MOOD_OMDB_SEEDS = {
  all: ['avengers', 'batman', 'matrix', 'mission', 'jurassic', 'spider', 'harry', 'star', 'dark', 'king'],
  action: ['john wick', 'mission', 'fast', 'matrix', 'die hard', 'terminator', 'rambo', 'bond'],
  adventure: ['indiana', 'pirates', 'jurassic', 'hobbit', 'jumanji', 'uncharted', 'avatar'],
  funny: ['hangover', 'comedy', 'rush hour', 'mr bean', 'shrek', 'ghostbusters', 'jump street'],
  heartbreaking: ['titanic', 'love', 'note', 'bridge', 'life', 'last', 'fault'],
  sad: ['beautiful', 'tears', 'green mile', 'moonlight', 'piano', 'home'],
  romantic: ['love', 'pride', 'wedding', 'valentine', 'romeo', 'holiday', 'crazy rich'],
  scifi: ['star wars', 'alien', 'blade', 'interstellar', 'dune', 'terminator', 'tron'],
  thriller: ['shutter', 'gone', 'prisoners', 'zodiac', 'silence', 'bourne', 'seven'],
  hype: ['rocky', 'creed', 'gladiator', 'mad max', 'top gun', 'furious'],
  motivated: ['rocky', 'coach', 'dream', 'miracle', 'champion', 'pursuit'],
  chill: ['summer', 'garden', 'hotel', 'paris', 'music', 'beach'],
  stressed: ['studio', 'secret', 'island', 'magic', 'panda', 'soul'],
  happy: ['toy story', 'finding', 'happy', 'lion king', 'disney', 'musical'],
  latenight: ['night', 'noir', 'shadow', 'city', 'neon', 'drive'],
  nostalgic: ['back to the future', 'indiana', 'classic', 'goonies', 'karate kid'],
  family: ['toy', 'shrek', 'frozen', 'lion', 'incredibles', 'despicable']
};

const HINDI_OMDB_SEEDS = [
  'dil', 'pyaar', 'singh', 'raja', 'ishq', 'tiger', 'pathaan', 'don', 'krrish', 'kabhi',
  'mohabbatein', 'zindagi', 'khushi', 'ghum', 'jaan', 'prem', 'deewana', 'aashiqui', 'golmaal', 'dhamaal',
  'housefull', 'dhoom', 'dabangg', 'singham', 'baaghi', 'war', 'jawan', 'animal', 'stree', 'bhool',
  'hera pheri', 'munna', 'drishyam', 'andhadhun', 'gully', 'dangal', 'lagaan', 'sholay', 'mughal', 'veer',
  'raazi', 'uri', 'kesari', 'padmaavat', 'bajirao', 'devdas', 'jab', 'rockstar', 'tamasha', 'barfi',
  'queen', 'piku', 'pink', 'article', 'gangubai', 'brahmastra', 'kalki', 'fighter', 'dunki', 'mission',
  'special', 'baby', 'holiday', 'raid', 'badhaai', 'dream girl', 'fukrey', 'bhediya', 'munjya', 'crew',
  'chhaava', 'shaitaan', 'maidaan', 'chandu', 'kill', 'sitaare', 'jolly', 'welcome', 'partner', 'hungama',
  'bhagam', 'garam masala', 'chup', 'dhol', 'de dana dan', 'no entry', 'ready', 'bodyguard', 'kick', 'sultan',
  'ek tha', 'chennai', 'happy new year', 'raees', 'fan', 'zero', 'om shanti', 'kal ho', 'kuch kuch', 'hum',
  'maine', 'saajan', 'karma', 'agani', 'coolie', 'gadar', 'border', 'sarfarosh', 'satya', 'company',
  'sarkar', 'gangs', 'omkara', 'haider', 'talvar', 'talaash', 'kahani', 'a wednesday', 'chak de', 'swades',
  'rang de', 'dil chahta', 'rock on', 'wake up', 'yeh jawaani', 'ae dil', 'sanju', 'kabir', 'shershaah', 'super 30'
];

const HINDI_OMDB_SEEDS_BY_MOOD = {
  funny: ['golmaal', 'dhamaal', 'housefull', 'hera pheri', 'bhool bhulaiyaa', 'welcome', 'hungama', 'fukrey', 'stree', 'munna', 'badhaai', 'dream girl', 'jolly', 'partner', 'no entry', 'chup chup ke', 'garam masala', 'dhol', 'de dana dan', 'madgaon', 'munjya', 'crew', 'khel khel', 'bad newz'],
  action: ['singham', 'dabangg', 'dhoom', 'baaghi', 'tiger', 'war', 'jawan', 'pathaan', 'don', 'fighter', 'kill', 'uri', 'gadar', 'krrish', 'kick', 'sultan', 'commandos', 'bodyguard', 'force', 'agani'],
  romantic: ['dil', 'pyaar', 'ishq', 'mohabbatein', 'aashiqui', 'kabhi', 'jab', 'ae dil', 'hum', 'saajan', 'devdas', 'veer', 'barfi', 'yeh jawaani', 'saiyaara', 'kal ho', 'kuch kuch', 'maine'],
  thriller: ['drishyam', 'andhadhun', 'kahani', 'talaash', 'special', 'baby', 'raid', 'shaitaan', 'badla', 'raazi', 'article', 'talvar', 'wednesday', 'satya', 'sarkar', 'gangs', 'omkara', 'haider'],
  sad: ['taare', 'tamasha', 'rockstar', 'devdas', 'aashiqui', 'kal ho', 'ghajini', 'lootera', 'masaan', 'guzaarish', 'sanju', 'highway'],
  heartbreaking: ['devdas', 'aashiqui', 'veer', 'kal ho', 'ghajini', 'rang de', 'bajrangi', 'shershaah', 'taare', 'masaan', 'lootera'],
  family: ['hum', 'kabhi', 'baghban', 'taare', 'piku', 'badhaai', '3 idiots', 'chhichhore', 'dangal', 'golmaal', 'housefull', 'welcome'],
  hype: ['rrr', 'krrish', 'jawan', 'pathaan', 'war', 'tiger', 'dhoom', 'dangal', 'sultan', 'uri', 'kesari', 'gadar', 'chhaava'],
  motivated: ['dangal', 'chak de', 'swades', 'lagaan', 'super 30', 'bhaag milkha', 'mary kom', 'chhichhore', '12th fail', 'lakshya', 'iqbal', 'udaan'],
  nostalgic: ['sholay', 'mughal', 'dilwale', 'kuch kuch', 'hum', 'maine', 'hera pheri', 'andaaz', 'rangeela', 'dil chahta', 'lagaan', 'sarfarosh']
};

const OMDB_NEW_YEARS = ['2025', '2024', '2026'];

function getOmdbApiKey() {
  try {
    return localStorage.getItem(OMDB_KEY_STORAGE) || DEFAULT_OMDB_KEY;
  } catch {
    return DEFAULT_OMDB_KEY;
  }
}

function setOmdbApiKey(key) {
  try {
    localStorage.setItem(OMDB_KEY_STORAGE, key.trim());
  } catch {
    // ignore storage errors
  }
}

function getOmdbQueryKey() {
  return `${state.mood || 'all'}|${state.language}|${state.sort}|${state.search.trim().toLowerCase()}`;
}

const itunesState = {
  seedIdx: 0,
  key: '',
  loading: false,
  loadedCount: 0
};

const SONG_SEEDS_BY_MOOD = {
  all: { Hindi: ['arijit singh', 'pritam', 'shreya ghoshal', 'anuv jain', 'atiff aslam', 'a r rahman'], English: ['the weeknd', 'coldplay', 'billie eilish', 'ed sheeran', 'imagine dragons', 'taylor swift'], Punjabi: ['diljit dosanjh', 'karan aujla', 'ap dhillon', 'shubh', 'sidhu moose wala'] },
  romantic: { Hindi: ['arijit singh romantic', 'shreya ghoshal love', 'prateek kuhad'], English: ['ed sheeran love', 'bruno mars', 'lana del rey'], Punjabi: ['diljit dosanjh love', 'ap dhillon'] },
  heartbreaking: { Hindi: ['arijit singh sad', 'darshan raval', 'anuv jain'], English: ['adele', 'billie eilish sad', 'lewis capaldi'], Punjabi: ['b praak', 'ammy virk sad'] },
  sad: { Hindi: ['arijit singh sad', 'mohit chauhan', 'kk sad'], English: ['coldplay', 'james arthur', 'sam smith'], Punjabi: ['b praak', 'jaani'] },
  hype: { Hindi: ['badshah', 'honey singh', 'tanishk bagchi'], English: ['the weeknd', 'travis scott', 'drake'], Punjabi: ['sidhu moose wala', 'karan aujla', 'shubh'] },
  happy: { Hindi: ['pritam dance', 'neha kakkar', 'benny dayal'], English: ['dua lipa', 'pharell williams', 'onerepublic'], Punjabi: ['diljit dosanjh', 'harrdy sandhu'] },
  chill: { Hindi: ['anuv jain', 'prateek kuhad', 'jasleen royal'], English: ['tame impala', 'cigarettes after sex', 'the neighbourhood'], Punjabi: ['ap dhillon', 'talwiinder'] },
  motivated: { Hindi: ['shankar mahadevan', 'sukhwinder singh', 'divine'], English: ['eminem', 'imagine dragons', 'linkin park'], Punjabi: ['sidhu moose wala', 'shubh'] },
  latenight: { Hindi: ['arijit singh night', 'mithoon', 'anuv jain'], English: ['the weeknd', 'arctic monkeys', 'joji'], Punjabi: ['talwiinder', 'ap dhillon'] },
  stressed: { Hindi: ['a r rahman calm', 'prateek kuhad', 'lucky ali'], English: ['coldplay', 'norah jones', 'marconi union'], Punjabi: ['satinder sartaaj'] }
};

async function fetchMoreItunesSongs() {
  if (itunesState.loading) return;
  const moodKey = SONG_SEEDS_BY_MOOD[state.mood || 'all'] ? (state.mood || 'all') : 'all';
  const langKey = ['Hindi', 'English', 'Punjabi'].includes(state.language) ? state.language : 'all';
  const q = state.search.trim();
  const isGeneric = ['song', 'songs', 'music', 'hindi', 'english', 'punjabi', 'new', 'bollywood'].includes(q.toLowerCase());

  const queryKey = `${moodKey}|${langKey}|${q.toLowerCase()}`;
  if (itunesState.key !== queryKey) {
    itunesState.key = queryKey;
    itunesState.seedIdx = 0;
  }

  let searchTerm;
  let inferredLang = langKey === 'all' ? 'Hindi' : langKey;
  if (q && !isGeneric) {
    searchTerm = q;
  } else {
    const moodSeeds = SONG_SEEDS_BY_MOOD[moodKey];
    const pool = langKey === 'all'
      ? [
          ...moodSeeds.Hindi.map(t => ({ t, l: 'Hindi' })),
          ...moodSeeds.English.map(t => ({ t, l: 'English' })),
          ...moodSeeds.Punjabi.map(t => ({ t, l: 'Punjabi' }))
        ]
      : moodSeeds[langKey].map(t => ({ t, l: langKey }));
    const chosen = pool[itunesState.seedIdx % pool.length];
    searchTerm = chosen.t;
    inferredLang = chosen.l;
  }

  itunesState.loading = true;
  updateLoadMoreBar();

  try {
    const country = inferredLang === 'English' ? 'US' : 'IN';
    const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(searchTerm)}&entity=song&country=${country}&limit=25`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const results = Array.isArray(data.results) ? data.results : [];

    const existingIds = new Set(RECOMMENDATIONS.map(i => i.id));
    const existingTitles = new Set(RECOMMENDATIONS.map(i => `${i.title.toLowerCase().trim()}|${i.creator.toLowerCase().trim()}`));
    let added = 0;

    results.forEach((track, idx) => {
      const title = (track.trackName || '').trim();
      const artist = (track.artistName || '').trim();
      if (!title || !artist) return;
      const id = `it_${track.trackId}`;
      const dupeKey = `${title.toLowerCase()}|${artist.toLowerCase()}`;
      if (existingIds.has(id) || existingTitles.has(dupeKey)) return;

      const year = track.releaseDate ? String(track.releaseDate).slice(0, 4) : '2024';
      const genre = track.primaryGenreName || 'Music';
      const moods = new Set([state.mood && state.mood !== 'all' ? state.mood : 'chill']);
      if (/pop|dance/i.test(genre)) moods.add('happy');
      if (/rock|hip-hop|rap/i.test(genre)) { moods.add('hype'); moods.add('motivated'); }
      if (/bollywood|indian/i.test(genre)) moods.add('romantic');
      if (/alternative|indie|acoustic/i.test(genre)) { moods.add('chill'); moods.add('latenight'); }

      const item = {
        id,
        type: 'song',
        title,
        creator: artist,
        year,
        language: inferredLang,
        rating: '4.7',
        emoji: '🎵',
        moods: Array.from(moods),
        tags: ['iTunes', genre],
        desc: track.collectionName
          ? `From the album "${track.collectionName}" — live pick from iTunes.`
          : 'Live song recommendation fetched directly from iTunes.',
        gradient: ANILIST_GRADIENTS[idx % ANILIST_GRADIENTS.length]
      };

      RECOMMENDATIONS.push(item);
      state.orderSeed.push(id);
      existingIds.add(id);
      existingTitles.add(dupeKey);

      if (track.artworkUrl100) {
        coverCache[id] = track.artworkUrl100.replace('100x100bb', '600x600bb');
      }
      added++;
    });

    if (added > 0) saveCoverCache();
    itunesState.loadedCount += added;
    itunesState.seedIdx += 1;
    showToast(added > 0 ? `🎵 Loaded ${added} live songs from iTunes!` : 'No new unique songs here — click again!');
  } catch {
    showToast('iTunes API busy — thodi der baad try karo');
  } finally {
    itunesState.loading = false;
    renderCards();
    updateLoadMoreBar();
  }
}

function updateLoadMoreBar() {
  const isAll = state.type === 'all';
  const isAnime = state.type === 'anime';
  const isMovie = state.type === 'movie';
  const isSong = state.type === 'song';
  const show = state.hasStarted && (isAll || isAnime || isMovie || isSong);
  loadMoreWrap.classList.toggle('hidden', !show);
  if (!show) return;

  const showMoviesBtn = isAll || isMovie;
  const showSongsBtn = isAll || isSong;
  const showAnimeBtn = isAll || isAnime;

  loadMoreMoviesBtn.classList.toggle('hidden', !showMoviesBtn);
  loadMoreSongsBtn.classList.toggle('hidden', !showSongsBtn);
  loadMoreAnimeBtn.classList.toggle('hidden', !showAnimeBtn);
  omdbKeyBtn.classList.toggle('hidden', !showMoviesBtn);

  // Movies button state
  if (omdbState.loading) {
    loadMoreMoviesBtn.disabled = true;
    loadMoreMoviesBtn.textContent = '⏳ Loading Movies...';
  } else {
    loadMoreMoviesBtn.disabled = false;
    loadMoreMoviesBtn.textContent = omdbState.loadedCount > 0
      ? `🎬 Load More Movies (+${omdbState.loadedCount} loaded)`
      : '🎬 Load More Live Movies (OMDb)';
  }

  // Songs button state
  if (itunesState.loading) {
    loadMoreSongsBtn.disabled = true;
    loadMoreSongsBtn.textContent = '⏳ Loading Songs...';
  } else {
    loadMoreSongsBtn.disabled = false;
    loadMoreSongsBtn.textContent = itunesState.loadedCount > 0
      ? `🎵 Load More Songs (+${itunesState.loadedCount} loaded)`
      : '🎵 Load More Live Songs (iTunes)';
  }

  // Anime button state
  const currentKey = getAniListQueryKey();
  const isSameKey = anilistState.key === currentKey;
  if (anilistState.loading) {
    loadMoreAnimeBtn.disabled = true;
    loadMoreAnimeBtn.textContent = '⏳ Loading Anime...';
  } else if (isSameKey && !anilistState.hasNextPage) {
    loadMoreAnimeBtn.disabled = true;
    loadMoreAnimeBtn.textContent = '✓ All Anime Loaded';
  } else {
    loadMoreAnimeBtn.disabled = false;
    loadMoreAnimeBtn.textContent = anilistState.loadedCount > 0
      ? `🎌 Load 24 More Anime (+${anilistState.loadedCount} loaded)`
      : '🎌 Load More Live Anime (AniList)';
  }

  // Meta text
  if (omdbState.lastError && showMoviesBtn) {
    loadMoreMeta.textContent = omdbState.lastError;
  } else if (omdbState.loading || anilistState.loading || itunesState.loading) {
    loadMoreMeta.textContent = 'Fetching fresh live picks with real covers & ratings...';
  } else if (isAll) {
    loadMoreMeta.textContent = `Showing ${RECOMMENDATIONS.filter(i => i.type === 'movie').length} movies, ${RECOMMENDATIONS.filter(i => i.type === 'song').length} songs & ${RECOMMENDATIONS.filter(i => i.type === 'anime').length} anime — load unlimited more live!`;
  } else if (isSong) {
    loadMoreMeta.textContent = itunesState.loadedCount > 0
      ? `${itunesState.loadedCount} live songs loaded from iTunes • Click again for more!`
      : `Want more than ${RECOMMENDATIONS.filter(i => i.type === 'song').length} songs? Pull unlimited live songs from iTunes!`;
  } else if (isMovie) {
    if (state.language === 'Hindi') {
      loadMoreMeta.textContent = omdbState.loadedCount > 0
        ? `${omdbState.loadedCount} live Bollywood movies loaded • Pull more from OMDb (10,000+ DB)`
        : 'Pull live Bollywood (Hindi) movies from OMDb (10,000+ DB)!';
    } else {
      loadMoreMeta.textContent = omdbState.loadedCount > 0
        ? `${omdbState.loadedCount} live movies loaded from OMDb • Click Load More for more!`
        : `Want more than ${RECOMMENDATIONS.filter(i => i.type === 'movie').length} movies? Pull live movies from OMDb (10,000+ DB)!`;
    }
  } else {
    const moodLabel = state.mood && state.mood !== 'all'
      ? MOODS.find(m => m.id === state.mood)?.label || state.mood
      : 'All Moods';
    loadMoreMeta.textContent = anilistState.loadedCount > 0
      ? `${anilistState.loadedCount} live anime added from AniList • Showing ${moodLabel}`
      : `Want more than ${RECOMMENDATIONS.filter(i => i.type === 'anime').length} anime? Pull live picks from AniList (10,000+ DB)`;
  }
}

async function fetchMoreOmdbMovies() {
  if (omdbState.loading) return;
  const apiKey = getOmdbApiKey();
  if (!apiKey) {
    showToast('🔑 Please enter your OMDb API key first');
    return;
  }

  const currentKey = getOmdbQueryKey();
  if (omdbState.key !== currentKey) {
    omdbState.key = currentKey;
    omdbState.page = 1;
    omdbState.seedIdx = 0;
  }
  omdbState.lastError = '';

  const q = state.search.trim();
  const isGeneric = ['movie', 'movies', 'hollywood', 'bollywood', 'south', 'new', 'hindi', 'english', 'dubbed', 'hollywood in hindi', 'hindi dubbed'].includes(q.toLowerCase());
  const seeds = state.language === 'Hindi'
    ? (HINDI_OMDB_SEEDS_BY_MOOD[state.mood] || HINDI_OMDB_SEEDS)
    : (MOOD_OMDB_SEEDS[state.mood || 'all'] || MOOD_OMDB_SEEDS.all);

  const searchTerm = (q && !isGeneric)
    ? q
    : seeds[omdbState.seedIdx % seeds.length];

  const params = new URLSearchParams({
    apikey: apiKey,
    s: searchTerm,
    type: 'movie',
    page: String(omdbState.page)
  });
  if (state.sort === 'new_only' && !/^\d{4}$/.test(q)) {
    const yearIdx = Math.floor(omdbState.seedIdx / Math.max(1, seeds.length)) % OMDB_NEW_YEARS.length;
    params.set('y', OMDB_NEW_YEARS[yearIdx]);
  }

  omdbState.loading = true;
  updateLoadMoreBar();

  try {
    const res = await fetch(`https://www.omdbapi.com/?${params.toString()}`);
    const data = await res.json();

    if (res.status === 401 || (data.Response === 'False' && /invalid api key/i.test(data.Error || ''))) {
      omdbState.lastError = '⚠️ OMDb key activate nahi hui — email inbox mein aayi verification link click karo, phir retry karo!';
      showToast('OMDb key email se activate karo!');
      return;
    }

    if (data.Response === 'False' || !Array.isArray(data.Search)) {
      if (!q || isGeneric) {
        omdbState.seedIdx += 1;
        omdbState.page = 1;
      }
      showToast(data.Error || 'No more movies for this search — try again!');
      return;
    }

    const existingIds = new Set(RECOMMENDATIONS.map(i => i.id));
    const existingTitles = new Set(RECOMMENDATIONS.map(i => i.title.toLowerCase().trim()));
    const freshBatch = data.Search.filter(m => {
      const id = `omdb_${m.imdbID}`;
      return !existingIds.has(id) && !existingTitles.has((m.Title || '').toLowerCase().trim());
    });

    // Fetch brief details for up to 10 movies so ratings, director, and plot show cleanly
    const detailPromises = freshBatch.slice(0, 10).map(m =>
      fetch(`https://www.omdbapi.com/?apikey=${encodeURIComponent(apiKey)}&i=${encodeURIComponent(m.imdbID)}&plot=short`)
        .then(r => r.json())
        .catch(() => m)
    );
    const detailed = await Promise.all(detailPromises);

    let added = 0;
    detailed.forEach((m, idx) => {
      const title = (m.Title || '').trim();
      if (!title) return;
      const id = `omdb_${m.imdbID}`;
      const year = String(m.Year || '2024').slice(0, 4);
      const langStr = (m.Language || '').split(',')[0].trim();
      const language = state.language === 'Hindi' || /hindi/i.test(langStr)
        ? 'Hindi'
        : state.language === 'South' || /telugu|tamil|malayalam|kannada/i.test(langStr)
          ? 'South'
          : state.language === 'Global'
            ? 'Global'
            : 'English';
      const rating = m.imdbRating && m.imdbRating !== 'N/A' ? m.imdbRating : '7.2';
      const director = m.Director && m.Director !== 'N/A' ? m.Director.split(',')[0].trim() : 'OMDb Pick';
      const genres = (m.Genre && m.Genre !== 'N/A') ? m.Genre.split(',').map(g => g.trim()) : ['Movie'];
      const desc = (m.Plot && m.Plot !== 'N/A')
        ? (m.Plot.length > 135 ? `${m.Plot.slice(0, 132).trim()}...` : m.Plot)
        : 'Live movie pick fetched directly from OMDb.';

      const moods = mapAniListGenresToMoods(genres, state.mood);
      const item = {
        id,
        type: 'movie',
        title,
        creator: director,
        year,
        language,
        rating,
        emoji: '🎬',
        moods,
        tags: ['OMDb', ...genres.slice(0, 2)],
        desc,
        gradient: ANILIST_GRADIENTS[idx % ANILIST_GRADIENTS.length]
      };

      if (state.language === 'HollywoodHindi' && language === 'English') {
        HINDI_DUBBED_IDS.add(id);
      }

      RECOMMENDATIONS.push(item);
      state.orderSeed.push(id);
      if (m.Poster && m.Poster !== 'N/A') {
        coverCache[id] = m.Poster;
      }
      added++;
    });

    if (added > 0) saveCoverCache();
    omdbState.loadedCount += added;
    const totalResults = Number(data.totalResults || 0);
    const maxPagesForSeed = Math.min(100, Math.max(1, Math.ceil(totalResults / 10)));
    if (omdbState.page >= maxPagesForSeed && (!q || isGeneric)) {
      omdbState.seedIdx += 1;
      omdbState.page = 1;
    } else if (omdbState.page >= 100) {
      omdbState.seedIdx += 1;
      omdbState.page = 1;
    } else {
      omdbState.page += 1;
    }
    const poolLabel = state.language === 'Hindi' ? 'Bollywood' : 'OMDb';
    showToast(added > 0 ? `🎬 Loaded ${added} more ${poolLabel} movies! (${omdbState.loadedCount} loaded)` : 'No new unique movies on this page — click again!');
  } catch {
    omdbState.lastError = 'OMDb connection issue — thodi der baad retry karo.';
    showToast('OMDb fetch failed — retry!');
  } finally {
    omdbState.loading = false;
    renderCards();
    updateLoadMoreBar();
  }
}

function stripHtmlTags(raw) {
  return String(raw || '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function mapAniListGenresToMoods(genres, currentMood) {
  const set = new Set();
  if (currentMood && currentMood !== 'all') set.add(currentMood);
  const g = (genres || []).map(x => x.toLowerCase());
  if (g.includes('action')) { set.add('action'); set.add('hype'); }
  if (g.includes('adventure') || g.includes('fantasy')) set.add('adventure');
  if (g.includes('comedy')) { set.add('funny'); set.add('happy'); }
  if (g.includes('drama')) { set.add('heartbreaking'); set.add('sad'); }
  if (g.includes('romance')) set.add('romantic');
  if (g.includes('sci-fi') || g.includes('mecha')) set.add('scifi');
  if (g.includes('thriller') || g.includes('mystery') || g.includes('psychological')) { set.add('thriller'); set.add('latenight'); }
  if (g.includes('slice of life')) { set.add('chill'); set.add('stressed'); set.add('family'); }
  if (g.includes('sports')) { set.add('motivated'); set.add('hype'); }
  if (g.includes('supernatural') || g.includes('horror')) set.add('latenight');
  if (set.size === 0) set.add('chill');
  return Array.from(set);
}

const ANILIST_GRADIENTS = [
  'linear-gradient(135deg, #4f46e5, #06b6d4)',
  'linear-gradient(135deg, #ec4899, #8b5cf6)',
  'linear-gradient(135deg, #f97316, #dc2626)',
  'linear-gradient(135deg, #10b981, #0ea5e9)',
  'linear-gradient(135deg, #6366f1, #0f172a)',
  'linear-gradient(135deg, #eab308, #ef4444)'
];

async function fetchMoreAniListAnime() {
  if (anilistState.loading) return;
  const currentKey = getAniListQueryKey();
  if (anilistState.key !== currentKey) {
    anilistState.key = currentKey;
    anilistState.page = 1;
    anilistState.hasNextPage = true;
  }

  const variables = {
    page: anilistState.page,
    perPage: 24,
    sort: state.sort === 'rating'
      ? ['SCORE_DESC']
      : state.sort === 'newest' || state.sort === 'new_only'
        ? ['START_DATE_DESC', 'POPULARITY_DESC']
        : ['POPULARITY_DESC']
  };

  const mappedGenre = state.mood && state.mood !== 'all' ? MOOD_TO_ANILIST_GENRE[state.mood] : null;
  if (mappedGenre) variables.genre = mappedGenre;

  const q = state.search.trim();
  const isGenericSearch = ['anime', 'crunchyroll', 'new', 'japanese', 'hindi', 'english', 'subbed', 'dubbed'].includes(q.toLowerCase());
  if (q && !isGenericSearch) {
    variables.search = q;
  }

  if (state.sort === 'new_only') {
    variables.yearGreater = 20231231;
  }

  const query = `
    query ($page: Int, $perPage: Int, $sort: [MediaSort], $genre: String, $search: String, $yearGreater: FuzzyDateInt) {
      Page(page: $page, perPage: $perPage) {
        pageInfo { hasNextPage }
        media(type: ANIME, isAdult: false, sort: $sort, genre: $genre, search: $search, startDate_greater: $yearGreater) {
          id
          title { english romaji }
          averageScore
          seasonYear
          startDate { year }
          genres
          description(asHtml: false)
          coverImage { extraLarge large }
          studios(isMain: true) { nodes { name } }
        }
      }
    }
  `;

  anilistState.loading = true;
  updateLoadMoreBar();

  try {
    const res = await fetch(ANILIST_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ query, variables })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    const pageData = payload.data?.Page;
    if (!pageData) throw new Error('Invalid AniList response');

    const existingTitles = new Set(RECOMMENDATIONS.map(i => i.title.toLowerCase().trim()));
    const existingIds = new Set(RECOMMENDATIONS.map(i => i.id));
    let added = 0;

    (pageData.media || []).forEach((media, idx) => {
      const title = (media.title?.english || media.title?.romaji || '').trim();
      if (!title) return;
      const id = `al_${media.id}`;
      if (existingIds.has(id) || existingTitles.has(title.toLowerCase())) return;

      const year = String(media.seasonYear || media.startDate?.year || '2024');
      const rating = media.averageScore ? (media.averageScore / 10).toFixed(1) : '7.5';
      const studio = media.studios?.nodes?.[0]?.name || 'Japanese Studio';
      const genres = media.genres || [];
      const rawDesc = stripHtmlTags(media.description);
      const desc = rawDesc
        ? (rawDesc.length > 135 ? `${rawDesc.slice(0, 132).trim()}...` : rawDesc)
        : 'Live anime pick fetched directly from AniList.';

      const item = {
        id,
        type: 'anime',
        title,
        creator: studio,
        year,
        language: 'Global',
        rating,
        emoji: '🎌',
        moods: mapAniListGenresToMoods(genres, state.mood),
        tags: ['AniList', ...genres.slice(0, 2)],
        desc,
        gradient: ANILIST_GRADIENTS[idx % ANILIST_GRADIENTS.length]
      };

      RECOMMENDATIONS.push(item);
      state.orderSeed.push(id);
      existingIds.add(id);
      existingTitles.add(title.toLowerCase());

      if (media.coverImage?.extraLarge || media.coverImage?.large) {
        coverCache[id] = media.coverImage.extraLarge || media.coverImage.large;
      }
      added++;
    });

    if (added > 0) saveCoverCache();
    anilistState.loadedCount += added;
    anilistState.page += 1;
    anilistState.hasNextPage = Boolean(pageData.pageInfo?.hasNextPage);
    showToast(added > 0 ? `🎌 Loaded ${added} more live anime from AniList!` : 'No new unique anime on this page — try Load More again!');
  } catch {
    showToast('AniList API busy — thodi der baad try karo');
  } finally {
    anilistState.loading = false;
    renderCards();
    updateLoadMoreBar();
  }
}

function saveCoverCache() {
  try {
    localStorage.setItem(COVER_CACHE_KEY, JSON.stringify(coverCache));
  } catch {
    // ignore storage errors
  }
}

async function fetchAniListAnimeCover(title) {
  const query = `
    query ($search: String) {
      Media(search: $search, type: ANIME, isAdult: false) {
        coverImage { extraLarge large }
        bannerImage
      }
    }
  `;
  const res = await fetch(ANILIST_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ query, variables: { search: title } })
  });
  if (!res.ok) return '';
  const payload = await res.json();
  const media = payload.data?.Media;
  if (!media) return '';
  return media.coverImage?.extraLarge || media.coverImage?.large || media.bannerImage || '';
}

async function fetchCoverUrl(item) {
  if (Object.prototype.hasOwnProperty.call(coverCache, item.id)) {
    return coverCache[item.id];
  }

  let url = '';
  try {
    if (item.type === 'song') {
      const term = `${item.title} ${item.creator}`;
      const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&limit=1`);
      if (res.ok) {
        const data = await res.json();
        const art = data.results?.[0]?.artworkUrl100;
        if (art) url = art.replace('100x100bb', '600x600bb');
      }
    } else if (item.type === 'anime') {
      try {
        url = await fetchAniListAnimeCover(item.title);
      } catch {
        // fall through to Wikipedia fallback
      }
      if (!url) {
        const searchTerms = [`${item.title} anime`, item.title];
        for (const q of searchTerms) {
          const res = await fetch(
            `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrlimit=1&prop=pageimages&pilicense=any&pithumbsize=500&format=json&origin=*`
          );
          if (!res.ok) continue;
          const data = await res.json();
          const pages = data.query?.pages ? Object.values(data.query.pages) : [];
          const thumb = pages[0]?.thumbnail?.source;
          if (thumb) {
            url = thumb;
            break;
          }
        }
      }
    } else {
      const searchTerms = item.type === 'kdrama'
        ? [`${item.title} TV series`, `${item.title} South Korean`, item.title]
        : [`${item.title} ${item.year} film`, `${item.title} film`];
      for (const q of searchTerms) {
        const res = await fetch(
          `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrlimit=1&prop=pageimages&pilicense=any&pithumbsize=500&format=json&origin=*`
        );
        if (!res.ok) continue;
        const data = await res.json();
        const pages = data.query?.pages ? Object.values(data.query.pages) : [];
        const thumb = pages[0]?.thumbnail?.source;
        if (thumb) {
          url = thumb;
          break;
        }
      }
    }
  } catch {
    // leave url empty to fall back to gradient + emoji
  }

  if (url) {
    coverCache[item.id] = url;
    saveCoverCache();
  }
  return url;
}

function processCoverQueue() {
  while (activeCoverFetches < MAX_CONCURRENT_COVERS && coverQueue.length > 0) {
    const job = coverQueue.shift();
    activeCoverFetches++;
    fetchCoverUrl(job.item)
      .then(url => {
        if (url) {
          applyCoverToImg(job.img, url);
        }
      })
      .finally(() => {
        pendingCoverIds.delete(job.item.id);
        activeCoverFetches--;
        processCoverQueue();
      });
  }
}

function applyCoverToImg(img, url) {
  if (!img || !img.isConnected || !url) return;
  const banner = img.closest('.card-banner');
  const bgImg = banner ? banner.querySelector('.card-cover-bg') : null;
  img.onload = () => {
    if (banner) {
      const ratio = img.naturalHeight > 0 ? img.naturalWidth / img.naturalHeight : 1;
      const isPortrait = ratio < 1.15;
      banner.classList.add('has-cover');
      banner.classList.toggle('is-portrait', isPortrait);
    }
  };
  img.onerror = () => {
    if (banner) {
      banner.classList.remove('has-cover');
      banner.classList.remove('is-portrait');
    }
    img.removeAttribute('src');
    if (bgImg) bgImg.removeAttribute('src');
  };
  if (bgImg) bgImg.src = url;
  img.src = url;
}

function queueCoverLoad(img, item) {
  if (!img || !item) return;
  if (coverCache[item.id]) {
    applyCoverToImg(img, coverCache[item.id]);
    return;
  }
  if (pendingCoverIds.has(item.id)) return;
  pendingCoverIds.add(item.id);
  coverQueue.push({ img, item });
  processCoverQueue();
}

function observeCardCovers() {
  if (coverObserver) {
    coverObserver.disconnect();
  }
  const imgs = cardsGrid.querySelectorAll('img.card-cover[data-item-id]');
  if (!('IntersectionObserver' in window)) {
    imgs.forEach(img => {
      const item = RECOMMENDATIONS.find(i => i.id === img.dataset.itemId);
      queueCoverLoad(img, item);
    });
    return;
  }
  coverObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const img = entry.target;
      coverObserver.unobserve(img);
      const item = RECOMMENDATIONS.find(i => i.id === img.dataset.itemId);
      queueCoverLoad(img, item);
    });
  }, { rootMargin: '250px 0px' });

  imgs.forEach(img => {
    const item = RECOMMENDATIONS.find(i => i.id === img.dataset.itemId);
    if (item && coverCache[item.id]) {
      applyCoverToImg(img, coverCache[item.id]);
    } else {
      coverObserver.observe(img);
    }
  });
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 2200);
}

function getYouTubeUrl(item) {
  let query;
  if (item.type === 'movie') {
    const dubSuffix = state.language === 'HollywoodHindi' && HINDI_DUBBED_IDS.has(item.id)
      ? ' hindi dubbed official trailer'
      : ' official trailer';
    query = `${item.title} ${item.year}${dubSuffix}`;
  } else if (item.type === 'anime') {
    const audioSuffix = state.language === 'AnimeHindi'
      ? ' hindi dubbed'
      : state.language === 'AnimeEnglish'
        ? ' english dubbed'
        : ' subbed';
    query = `${item.title} anime${audioSuffix} official trailer`;
  } else if (item.type === 'kdrama') {
    const audioSuffix = state.language === 'KdramaHindi'
      ? ' hindi dubbed'
      : state.language === 'KdramaEnglish'
        ? ' english dubbed'
        : '';
    query = `${item.title} kdrama${audioSuffix} official trailer`;
  } else {
    query = `${item.title} ${item.creator} official audio`;
  }
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function getSecondLink(item) {
  if (item.type === 'song') {
    return {
      label: '🎧 Spotify',
      url: `https://open.spotify.com/search/${encodeURIComponent(`${item.title} ${item.creator}`)}`
    };
  }
  if (item.type === 'anime') {
    return {
      label: '🟠 Crunchyroll',
      url: `https://www.crunchyroll.com/search?q=${encodeURIComponent(item.title)}`
    };
  }
  return {
    label: '⭐ IMDb',
    url: `https://www.imdb.com/find/?q=${encodeURIComponent(item.title)}`
  };
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function getFilteredItems() {
  const q = state.search.trim().toLowerCase();
  const ordered = state.orderSeed
    .map(id => RECOMMENDATIONS.find(i => i.id === id))
    .filter(Boolean);

  const filtered = ordered.filter(item => {
    const matchMood = !state.mood || state.mood === 'all' || item.moods.includes(state.mood);
    const matchType = state.type === 'all' || item.type === state.type;
    const isHindiDub = HINDI_DUBBED_IDS.has(item.id);
    const isAnimeHindiDub = ANIME_HINDI_DUB_IDS.has(item.id);
    const isKdramaHindiDub = KDRAMA_HINDI_DUB_IDS.has(item.id);
    let matchLang = true;
    if (state.language !== 'all') {
      if (state.language === 'HollywoodHindi') {
        matchLang = item.type === 'movie' && item.language === 'English' && isHindiDub;
      } else if (state.language === 'AnimeHindi') {
        matchLang = item.type === 'anime' && isAnimeHindiDub;
      } else if (state.language === 'KdramaHindi') {
        matchLang = item.type === 'kdrama' && isKdramaHindiDub;
      } else if (['Japanese', 'AnimeEnglish'].includes(state.language)) {
        matchLang = item.type === 'anime';
      } else if (['Korean', 'KdramaEnglish'].includes(state.language)) {
        matchLang = item.type === 'kdrama';
      } else {
        matchLang = item.language === state.language;
      }
    }
    const matchNewOnly = state.sort !== 'new_only' || Number(item.year) >= 2024;
    const matchSearch = !q ||
      item.title.toLowerCase().includes(q) ||
      item.creator.toLowerCase().includes(q) ||
      item.language.toLowerCase().includes(q) ||
      String(item.year).includes(q) ||
      item.tags.some(t => t.toLowerCase().includes(q)) ||
      item.desc.toLowerCase().includes(q) ||
      (q === 'hollywood' && item.language === 'English' && item.type === 'movie') ||
      ((q === 'hollywood in hindi' || q === 'hindi dubbed' || q === 'dubbed') && isHindiDub) ||
      (q === 'bollywood' && item.language === 'Hindi' && item.type === 'movie') ||
      (q === 'anime' && item.type === 'anime') ||
      ((q === 'kdrama' || q === 'k-drama' || q === 'korean') && (item.type === 'kdrama' || item.tags.some(t => t.toLowerCase() === 'korean'))) ||
      (q === 'south' && item.language === 'South') ||
      (q === 'new' && Number(item.year) >= 2024);
    return matchMood && matchType && matchLang && matchNewOnly && matchSearch;
  });

  if (state.sort === 'newest' || state.sort === 'new_only') {
    filtered.sort((a, b) => Number(b.year) - Number(a.year) || Number(b.rating) - Number(a.rating));
  } else if (state.sort === 'rating') {
    filtered.sort((a, b) => Number(b.rating) - Number(a.rating) || Number(b.year) - Number(a.year));
  }

  return filtered;
}

// Rendering
function renderMoods() {
  moodGrid.innerHTML = MOODS.map(m => `
    <button
      type="button"
      class="mood-chip ${state.mood === m.id ? 'active' : ''}"
      data-mood="${m.id}"
      aria-pressed="${state.mood === m.id}"
    >
      <span>${m.emoji}</span>
      <span>${m.label}</span>
    </button>
  `).join('');

  const current = MOODS.find(m => m.id === state.mood);
  if (current) {
    activeMoodLabel.textContent = current.id === 'all'
      ? `${current.emoji} ${current.label}`
      : `${current.emoji} ${current.label} Mode`;
  } else {
    activeMoodLabel.textContent = '🎧 Pick a Mood';
  }
  document.body.setAttribute('data-mood', state.mood || 'all');
}

function renderCards() {
  if (!state.hasStarted) {
    startPrompt.classList.remove('hidden');
    controlsBar.classList.add('hidden');
    resultsMeta.classList.add('hidden');
    cardsGrid.classList.add('hidden');
    loadMoreWrap.classList.add('hidden');
    emptyState.classList.add('hidden');
    cardsGrid.innerHTML = '';
    return;
  }

  startPrompt.classList.add('hidden');
  controlsBar.classList.remove('hidden');
  resultsMeta.classList.remove('hidden');
  cardsGrid.classList.remove('hidden');

  const items = getFilteredItems();
  const currentMood = MOODS.find(m => m.id === state.mood);
  const hasFilters = state.type !== 'all' || state.language !== 'all' || state.sort !== 'featured' || state.search.trim() !== '';

  resetFiltersBtn.classList.toggle('hidden', !hasFilters);

  const moodLabelText = !state.mood || state.mood === 'all'
    ? 'all moods'
    : `${currentMood.emoji} ${currentMood.label} mood`;

  if (items.length === 0) {
    cardsGrid.innerHTML = '';
    emptyState.classList.remove('hidden');
    resultsCount.textContent = `0 picks for ${moodLabelText}`;
    updateLoadMoreBar();
    return;
  }

  emptyState.classList.add('hidden');
  resultsCount.textContent = `Showing ${items.length} ${items.length === 1 ? 'pick' : 'picks'} for ${moodLabelText}`;
  saveLastTopIds(items.map(item => item.id));

  cardsGrid.innerHTML = items.map((item, idx) => {
    const isSaved = state.savedIds.includes(item.id);
    const second = getSecondLink(item);
    const isNew = Number(item.year) >= 2024;
    let dubBadgeText = '';
    if (state.language === 'HollywoodHindi' && HINDI_DUBBED_IDS.has(item.id)) {
      dubBadgeText = 'Hindi Dub';
    } else if (state.language === 'AnimeHindi' && ANIME_HINDI_DUB_IDS.has(item.id)) {
      dubBadgeText = 'Hindi Dub';
    } else if (state.language === 'KdramaHindi' && KDRAMA_HINDI_DUB_IDS.has(item.id)) {
      dubBadgeText = 'Hindi Dub';
    } else if (state.language === 'AnimeEnglish' || state.language === 'KdramaEnglish') {
      dubBadgeText = 'Eng Dub';
    }
    const baseLang = item.type === 'anime'
      ? 'Japanese'
      : item.type === 'kdrama'
        ? 'Korean'
        : item.language;
    const metaLang = dubBadgeText
      ? `${baseLang} • ${dubBadgeText}`
      : state.language === 'Japanese' && item.type === 'anime'
        ? 'Japanese • Subbed'
        : baseLang;
    const typeLabel = item.type === 'movie'
      ? '🎬 Movie'
      : item.type === 'anime'
        ? '🎌 Anime'
        : item.type === 'kdrama'
          ? '🫰 K-Drama'
          : '🎵 Song';
    const typeName = item.type === 'movie'
      ? 'Movie'
      : item.type === 'anime'
        ? 'Anime'
        : item.type === 'kdrama'
          ? 'K-Drama'
          : 'Song';
    return `
      <article class="card" style="animation-delay: ${Math.min(idx * 25, 250)}ms">
        <div class="card-banner" style="background: ${item.gradient}">
          <img
            class="card-cover-bg"
            aria-hidden="true"
            alt=""
            loading="lazy"
            referrerpolicy="no-referrer"
          />
          <img
            class="card-cover"
            data-item-id="${item.id}"
            alt="${escapeHtml(item.title)} cover"
            loading="lazy"
            referrerpolicy="no-referrer"
          />
          <div class="banner-pills">
            <span class="type-pill">${typeLabel}</span>
            ${isNew ? '<span class="new-pill">New</span>' : ''}
            ${dubBadgeText ? `<span class="dub-pill">${dubBadgeText}</span>` : ''}
          </div>
          <button
            type="button"
            class="fav-btn ${isSaved ? 'saved' : ''}"
            data-fav="${item.id}"
            aria-label="${isSaved ? 'Remove from saved' : 'Save to favorites'}"
            title="${isSaved ? 'Remove from saved' : 'Save to favorites'}"
          >
            ${isSaved ? '♥' : '♡'}
          </button>
          <div style="margin-left: auto;" class="card-emoji" aria-hidden="true">${item.emoji}</div>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h3 class="card-title">${escapeHtml(item.title)}</h3>
            <span class="rating">★ ${item.rating}</span>
          </div>
          <div class="card-type-line">${typeLabel} • Type: ${typeName}</div>
          <div class="card-meta">
            ${escapeHtml(item.creator)} • ${item.year} • ${escapeHtml(metaLang)}
          </div>
          <p class="card-desc">${escapeHtml(item.desc)}</p>
          <div class="tag-row">
            ${item.tags.map(tag => `<span class="tag">#${escapeHtml(tag)}</span>`).join('')}
          </div>
          <div class="card-actions">
            <a class="action-link" href="${getYouTubeUrl(item)}" target="_blank" rel="noopener noreferrer">
              ${item.type === 'song' ? '▶ Listen' : '▶ Trailer'}
            </a>
            <a class="action-link" href="${second.url}" target="_blank" rel="noopener noreferrer">
              ${second.label}
            </a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  observeCardCovers();
  updateLoadMoreBar();
}

function renderSpotlight(item) {
  if (!item) {
    spotlightSection.classList.add('hidden');
    return;
  }
  const second = getSecondLink(item);
  const isSaved = state.savedIds.includes(item.id);
  spotlightSection.classList.remove('hidden');
  spotlightSection.innerHTML = `
    <div>
      <span class="spotlight-badge">✨ Surprise Pick • ${item.type === 'movie' ? 'Movie' : 'Song'}</span>
      <h3>${item.emoji} ${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.creator)} (${item.year} • ${escapeHtml(item.language)}) — ${escapeHtml(item.desc)}</p>
    </div>
    <div class="spotlight-actions">
      <a class="btn btn-primary" href="${getYouTubeUrl(item)}" target="_blank" rel="noopener noreferrer">
        ${item.type === 'movie' ? '▶ Watch Trailer' : '▶ Play on YouTube'}
      </a>
      <a class="btn btn-secondary" href="${second.url}" target="_blank" rel="noopener noreferrer">
        ${second.label}
      </a>
      <button class="btn btn-ghost" type="button" data-fav="${item.id}">
        ${isSaved ? '♥ Saved' : '♡ Save'}
      </button>
    </div>
  `;
}

function renderSaved() {
  savedCount.textContent = state.savedIds.length;
  const savedItems = state.savedIds
    .map(id => RECOMMENDATIONS.find(i => i.id === id))
    .filter(Boolean);

  if (savedItems.length === 0) {
    savedList.innerHTML = `
      <div class="empty-state" style="padding: 36px 16px;">
        <div class="empty-emoji">💭</div>
        <h3>Nothing saved yet</h3>
        <p>Tap the heart icon on any movie or song to build your vibe list.</p>
      </div>
    `;
    clearSavedBtn.classList.add('hidden');
    return;
  }

  clearSavedBtn.classList.remove('hidden');
  savedList.innerHTML = savedItems.map(item => `
    <div class="saved-item">
      <div class="saved-item-info">
        <div class="saved-item-title">${item.emoji} ${escapeHtml(item.title)}</div>
        <div class="saved-item-sub">${item.type === 'movie' ? 'Movie' : 'Song'} • ${escapeHtml(item.creator)} • ${escapeHtml(item.language)}</div>
      </div>
      <div style="display:flex; gap:6px; flex-shrink:0;">
        <a class="icon-btn" style="display:inline-flex;align-items:center;justify-content:center;text-decoration:none;font-size:0.8rem;" href="${getYouTubeUrl(item)}" target="_blank" rel="noopener noreferrer" title="Open on YouTube">▶</a>
        <button class="icon-btn" type="button" data-remove-saved="${item.id}" title="Remove">✕</button>
      </div>
    </div>
  `).join('');
}

function toggleFavorite(id) {
  const item = RECOMMENDATIONS.find(i => i.id === id);
  if (!item) return;

  if (state.savedIds.includes(id)) {
    state.savedIds = state.savedIds.filter(savedId => savedId !== id);
    showToast(`Removed "${item.title}" from Saved`);
  } else {
    state.savedIds.unshift(id);
    showToast(`Saved "${item.title}" ♥`);
  }
  saveSavedIds();
  renderCards();
  renderSaved();
  if (!spotlightSection.classList.contains('hidden')) {
    const currentSpotlightId = spotlightSection.querySelector('[data-fav]')?.getAttribute('data-fav');
    if (currentSpotlightId === id) {
      renderSpotlight(item);
    }
  }
}

function shuffleOrder(silent = false) {
  state.orderSeed = buildFreshOrder();
  if (!silent) {
    renderCards();
    showToast('🔀 Fresh picks loaded!');
  }
}

function resetFilters() {
  state.type = 'all';
  state.sort = 'featured';
  state.search = '';
  searchInput.value = '';
  sortFilter.value = 'featured';
  tabs.forEach(t => {
    const active = t.dataset.type === 'all';
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });
  syncLanguageOptions('all');
  renderCards();
}

function openDrawer() {
  savedDrawer.classList.remove('hidden');
  drawerBackdrop.classList.remove('hidden');
}

function closeDrawer() {
  savedDrawer.classList.add('hidden');
  drawerBackdrop.classList.add('hidden');
}

function startExploring(options = {}) {
  state.hasStarted = true;
  state.mood = options.mood || 'all';
  state.type = options.type || 'all';
  state.sort = options.sort || 'featured';
  state.search = '';
  searchInput.value = '';
  sortFilter.value = state.sort;
  tabs.forEach(t => {
    const active = t.dataset.type === state.type;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });
  syncLanguageOptions(options.language || 'all');
  spotlightSection.classList.add('hidden');
  shuffleOrder(true);
  renderMoods();
  renderCards();
}

// Event Listeners
brandHome.addEventListener('click', e => {
  e.preventDefault();
  state.hasStarted = false;
  state.mood = null;
  spotlightSection.classList.add('hidden');
  resetFilters();
  renderMoods();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

startAllBtn.addEventListener('click', () => startExploring({ mood: 'all' }));
startHollywoodBtn.addEventListener('click', () => startExploring({ mood: 'all', type: 'movie', language: 'English' }));
startHollywoodHindiBtn.addEventListener('click', () => startExploring({ mood: 'all', type: 'movie', language: 'HollywoodHindi' }));
startAnimeBtn.addEventListener('click', () => startExploring({ mood: 'all', type: 'anime' }));
startKdramaBtn.addEventListener('click', () => startExploring({ mood: 'all', type: 'kdrama' }));
startNewBtn.addEventListener('click', () => startExploring({ mood: 'all', type: 'movie', sort: 'new_only' }));

moodGrid.addEventListener('click', e => {
  const btn = e.target.closest('.mood-chip');
  if (!btn) return;
  state.hasStarted = true;
  state.mood = btn.dataset.mood;
  spotlightSection.classList.add('hidden');
  shuffleOrder(true);
  renderMoods();
  renderCards();
});

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    state.type = tab.dataset.type;
    tabs.forEach(t => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    syncLanguageOptions('all');
    renderCards();
  });
});

languageFilter.addEventListener('change', e => {
  state.language = e.target.value;
  renderCards();
});

sortFilter.addEventListener('change', e => {
  state.sort = e.target.value;
  renderCards();
});

searchInput.addEventListener('input', e => {
  state.search = e.target.value;
  renderCards();
});

resetFiltersBtn.addEventListener('click', resetFilters);
emptyResetBtn.addEventListener('click', resetFilters);

shuffleBtn.addEventListener('click', () => {
  if (!state.hasStarted) {
    state.hasStarted = true;
    state.mood = 'all';
    renderMoods();
  }
  shuffleOrder();
});

refreshTopBtn.addEventListener('click', () => {
  shuffleOrder();
});

refreshBottomBtn.addEventListener('click', () => {
  shuffleOrder();
  resultsMeta.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

surpriseBtn.addEventListener('click', () => {
  if (!state.hasStarted) {
    state.hasStarted = true;
    if (!state.mood) state.mood = 'all';
    renderMoods();
    renderCards();
  }
  const pool = getFilteredItems();
  const source = pool.length > 0
    ? pool
    : RECOMMENDATIONS.filter(i => !state.mood || state.mood === 'all' || i.moods.includes(state.mood));
  if (source.length === 0) return;
  const pick = source[Math.floor(Math.random() * source.length)];
  renderSpotlight(pick);
  spotlightSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

loadMoreMoviesBtn.addEventListener('click', fetchMoreOmdbMovies);
loadMoreSongsBtn.addEventListener('click', fetchMoreItunesSongs);
loadMoreAnimeBtn.addEventListener('click', fetchMoreAniListAnime);

omdbKeyBtn.addEventListener('click', () => {
  const current = getOmdbApiKey();
  const entered = window.prompt('Enter your free OMDb API Key (from omdbapi.com):', current);
  if (entered !== null && entered.trim()) {
    setOmdbApiKey(entered.trim());
    omdbState.lastError = '';
    showToast('🔑 OMDb API key saved!');
    updateLoadMoreBar();
  }
});

document.addEventListener('click', e => {
  const favBtn = e.target.closest('[data-fav]');
  if (favBtn) {
    toggleFavorite(favBtn.dataset.fav);
    return;
  }
  const removeBtn = e.target.closest('[data-remove-saved]');
  if (removeBtn) {
    toggleFavorite(removeBtn.dataset.removeSaved);
  }
});

openSavedBtn.addEventListener('click', openDrawer);
closeSavedBtn.addEventListener('click', closeDrawer);
drawerBackdrop.addEventListener('click', closeDrawer);

clearSavedBtn.addEventListener('click', () => {
  state.savedIds = [];
  saveSavedIds();
  renderCards();
  renderSaved();
  showToast('Cleared all saved picks');
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeDrawer();
});

// Initial Render (do not auto-search or auto-load covers on startup)
searchInput.value = '';
state.search = '';
state.hasStarted = false;
state.mood = null;
syncLanguageOptions('all');
renderMoods();
renderCards();
renderSaved();
