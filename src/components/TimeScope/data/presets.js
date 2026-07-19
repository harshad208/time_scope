/* ------------------------------------------------------------------ */
/*  Illustrative demo dataset — three preset destinations.             */
/*  Figures are approximations for demonstration, not verified record. */
/* ------------------------------------------------------------------ */

export const PRESETS = {
  "mumbai-1947": {
    city: "Mumbai",
    year: 1947,
    country: "British India → Republic of India",
    government: "Crown rule ending → independent parliamentary republic",
    majorEvent: "Independence from British rule",
    heroNote: "A port city standing on the threshold of a new nation.",
    timeline: [
      { year: 1857, note: "Revolt against East India Company rule ripples across the subcontinent." },
      { year: 1896, note: "An outbreak reshapes public health and housing across the city." },
      { year: 1930, note: "The Salt March galvanizes the independence movement nationwide." },
      { year: 1947, note: "India gains independence; the city becomes a gateway to a new republic." },
      { year: 1960, note: "Bombay State splits, and the city becomes capital of Maharashtra." },
    ],
    stats: [
      { label: "Population", value: 2.9, decimals: 1, suffix: "M" },
      { label: "Registered motor vehicles", value: 27, decimals: 0, suffix: "K" },
      { label: "Homes with electricity", value: 18, decimals: 0, suffix: "%" },
    ],
    events: [
      { title: "India becomes independent", date: "15 August 1947", desc: "Authority transfers from the British Crown to a self-governing India after decades of organized resistance." },
      { title: "Partition displacement", date: "August 1947", desc: "Mass migration across the new India–Pakistan border reshapes cities on both sides." },
    ],
    people: [
      { name: "Mahatma Gandhi", role: "Independence leader", note: "Championed nonviolent resistance from bases across the region." },
      { name: "Homi Bhabha", role: "Physicist", note: "Laying groundwork here for India's nuclear research program." },
    ],
    dailyLife: {
      transport: "Steam trains and horse-drawn carriages share the road with early motor taxis.",
      education: "A patchwork of mission schools, government schools, and elite colleges.",
      currency: "Indian rupee, still pegged to British sterling.",
      food: "Street-side chai stalls and Irani cafés anchor daily life.",
      entertainment: "Single-screen cinema halls showing the first wave of Bollywood talkies.",
      housing: "Colonial-era chawls house much of the working population.",
    },
    newspaper: {
      outlet: "City Gazette — illustrative recreation",
      headline: "A New Flag Rises Over the City",
      snippet: "Crowds gathered before dawn as the old flag came down for the last time, and a new republic began its first morning.",
    },
    funFacts: [
      "A cinema ticket cost only a few annas — a fraction of a rupee.",
      "The suburban rail network already moved hundreds of thousands of commuters a day.",
      "English and Marathi shared space on most public signage.",
    ],
    compare: {
      then: { population: "2.9M", skyline: "Low-rise colonial architecture, church spires, and dockyards.", transport: "Steam-hauled suburban trains." },
      now: { population: "20M+ metro", skyline: "Dense high-rises and an expanding metro-rail network.", transport: "Electric suburban rail, metro lines, and highways." },
    },
  },

  "tokyo-1923": {
    city: "Tokyo",
    year: 1923,
    country: "Empire of Japan",
    government: "Constitutional monarchy under the Taishō era",
    majorEvent: "The Great Kantō earthquake",
    heroNote: "A rapidly modernizing capital, rebuilt from the ground up within a single year.",
    timeline: [
      { year: 1868, note: "The Meiji Restoration opens the city to rapid Western-style modernization." },
      { year: 1900, note: "Electric trams begin replacing horse-drawn carriages on major streets." },
      { year: 1923, note: "A magnitude-7.9 earthquake and ensuing fires devastate the city." },
      { year: 1930, note: "Reconstruction gives the city wider roads and reinforced concrete buildings." },
      { year: 1945, note: "Wartime bombing reshapes the city once again." },
    ],
    stats: [
      { label: "Population", value: 2.3, decimals: 1, suffix: "M" },
      { label: "Buildings destroyed", value: 570, decimals: 0, suffix: "K" },
      { label: "Rebuilt within a decade", value: 65, decimals: 0, suffix: "%" },
    ],
    events: [
      { title: "The Great Kantō earthquake", date: "1 September 1923", desc: "A powerful earthquake strikes at midday, igniting fires that sweep through wooden districts of the city." },
      { title: "Reconstruction begins", date: "Late 1923", desc: "City planners widen streets and mandate fire-resistant construction for the rebuild." },
    ],
    people: [
      { name: "Gotō Shinpei", role: "Home Minister", note: "Led the ambitious reconstruction plan for the capital." },
      { name: "Akutagawa Ryūnosuke", role: "Writer", note: "Chronicled the anxieties of a modernizing, and then shattered, city." },
    ],
    dailyLife: {
      transport: "Electric trams crisscross the city, alongside a growing rail network.",
      education: "Compulsory elementary education is near-universal; middle schools expand rapidly.",
      currency: "Japanese yen, increasingly tied to international trade.",
      food: "Noodle stalls and the first Western-style cafés appear alongside traditional izakaya.",
      entertainment: "Silent film houses and kabuki theaters draw large crowds.",
      housing: "Wooden row houses dominate, a vulnerability the earthquake exposes.",
    },
    newspaper: {
      outlet: "Capital Herald — illustrative recreation",
      headline: "City Shaken, Fires Rage Through the Night",
      snippet: "Survivors describe a sky glowing orange as fire swept from district to district faster than anyone could flee.",
    },
    funFacts: [
      "The earthquake struck right at lunchtime, when many cooking fires were lit — worsening the blaze.",
      "The rebuilt city adopted some of Asia's earliest fire-resistant building codes.",
      "Radio broadcasting arrived in the capital just two years after the quake.",
    ],
    compare: {
      then: { population: "2.3M", skyline: "Low wooden row houses interrupted by new brick landmarks.", transport: "Electric trams and a young rail network." },
      now: { population: "14M city, 37M metro", skyline: "One of the world's densest skylines of towers and rail hubs.", transport: "The busiest urban rail network on Earth." },
    },
  },

  "paris-1889": {
    city: "Paris",
    year: 1889,
    country: "French Third Republic",
    government: "Parliamentary republic",
    majorEvent: "The Exposition Universelle and the debut of the Eiffel Tower",
    heroNote: "A world's fair transforms the skyline and the city's sense of its own future.",
    timeline: [
      { year: 1789, note: "Revolution reshapes the nation's politics for a century to come." },
      { year: 1853, note: "Haussmann's renovation begins carving the city's grand boulevards." },
      { year: 1889, note: "The Exposition Universelle opens, crowned by a new iron tower." },
      { year: 1900, note: "A second world's fair brings the first metro line to the city." },
      { year: 1920, note: "The postwar city becomes a magnet for artists and writers." },
    ],
    stats: [
      { label: "Population", value: 2.5, decimals: 1, suffix: "M" },
      { label: "Fair visitors", value: 32, decimals: 0, suffix: "M" },
      { label: "Height of the new tower", value: 300, decimals: 0, suffix: "m" },
    ],
    events: [
      { title: "The Eiffel Tower opens", date: "31 March 1889", desc: "Built as the fair's entrance arch, the iron tower briefly becomes the tallest structure ever built." },
      { title: "Exposition Universelle opens", date: "6 May 1889", desc: "The world's fair showcases new technology, art, and engineering to millions of visitors." },
    ],
    people: [
      { name: "Gustave Eiffel", role: "Engineer", note: "His firm designed and built the fair's iconic centerpiece." },
      { name: "Thomas Edison", role: "Inventor", note: "Exhibited his phonograph to fairgoers, among the sensations of the season." },
    ],
    dailyLife: {
      transport: "Horse-drawn omnibuses and the first electric fair shuttles.",
      education: "Free, compulsory primary education, recently mandated nationwide.",
      currency: "French franc, on the gold standard.",
      food: "Grand café culture flourishes along the new boulevards.",
      entertainment: "Cabarets, salons, and the spectacle of the fair itself.",
      housing: "Uniform Haussmann-style apartment blocks line the boulevards.",
    },
    newspaper: {
      outlet: "Le Boulevard Quotidien — illustrative recreation",
      headline: "Iron Giant Opens Its Doors to the World",
      snippet: "Visitors climbed higher than any structure had ever allowed, and the city below looked, for the first time, like a toy.",
    },
    funFacts: [
      "The tower was meant to be dismantled after twenty years, but proved too useful as a radio antenna.",
      "Many prominent artists of the day publicly criticized the tower's design before it opened.",
      "The fair introduced many visitors to their first taste of foreign cuisines from around the world.",
    ],
    compare: {
      then: { population: "2.5M", skyline: "Uniform stone boulevards, crowned by one new iron tower.", transport: "Horse-drawn omnibuses." },
      now: { population: "2.1M city, 11M metro", skyline: "The same boulevards, now a protected historic silhouette.", transport: "One of the world's densest metro networks." },
    },
  },
};
