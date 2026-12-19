export const flowers = {
  rose: "Red rose",
  tulip: "Pink tulip",
  lily: "White lily",
  sunflower: "Sunflower",
  peony: "Peony",
  daisy: "Daisy",
  lavender: "Lavender",
  cherry: "Cherry blossom",
  hydrangea: "Hydrangea",
  gerbera: "Gerbera",
} as const;
export type Flower = keyof typeof flowers;
export const papers = {
  kraft: "#c69c72",
  blush: "#f6b9cb",
  dots: "#fff3d9",
  lavender: "#cfbde5",
  mint: "#b6d9c6",
  news: "#e8dfcc",
} as const;
export const paperNames = {
  kraft: "Kraft brown",
  blush: "Blush pink",
  dots: "Cream with dots",
  lavender: "Soft lavender",
  mint: "Mint",
  news: "Newspaper print",
};
export const ribbons = {
  red: "#ae4351",
  pink: "#d87d9b",
  white: "#fffaf3",
  gold: "#c79639",
  lavender: "#ad91c7",
  mint: "#77ac94",
} as const;
export const styles = {
  bow: "Simple bow",
  double: "Double bow",
  twine: "Twine wrap",
} as const;
export const config = {
  recipientName: "[HER NAME]",
  senderName: "[MY NAME]",
  unlockPassword: "",
  letter:
    "I like imagining you at a real flower stall, turning one stem and then another until the bunch in your hand feels just right. If I were there, I would carry it home for you. I made this little place so you could come back to that feeling whenever you like.",
  flowerMeanings: {
    rose: "I choose you, again and again.",
    tulip: "Ordinary mornings feel sweeter with you.",
    lily: "You make quiet feel like home.",
    sunflower: "You turn my face toward the light.",
    peony: "I love the way you open up in your own time.",
    daisy: "You find joy in the smallest things.",
    lavender: "I hope you always find rest beside me.",
    cherry: "A fleeting moment can stay with me all day.",
    hydrangea: "So many little reasons, all gathered together.",
    gerbera: "Your laughter changes the whole room.",
  } satisfies Record<Flower, string>,
  reasons: [
    "You remember the little things I mention in passing.",
    "You make room for my unfinished thoughts.",
    "Even a short walk feels like a date with you.",
  ],
  memories: [
    "A page for the first time we met.",
    "A page for a joke only we understand.",
    "A page for a day we wanted to keep.",
  ],
  plans: [
    "Buy flowers at a weekend market",
    "Find a café with a sunny window",
    "Take a photo strip together",
    "Watch the moon on a quiet night",
  ],
  photos: [
    {
      src: "cards/01.svg",
      caption: "A little flower market",
      alt: "Illustrated flower market postcard",
    },
    {
      src: "cards/02.svg",
      caption: "Coffee for two",
      alt: "Illustrated coffee cups",
    },
    {
      src: "cards/03.svg",
      caption: "A walk by the waves",
      alt: "Illustrated seaside postcard",
    },
    {
      src: "cards/04.svg",
      caption: "A picnic afternoon",
      alt: "Illustrated picnic basket",
    },
    {
      src: "cards/05.svg",
      caption: "A sky full of stars",
      alt: "Illustrated crescent moon",
    },
    {
      src: "cards/06.svg",
      caption: "The way home",
      alt: "Illustrated cottage",
    },
  ],
  song: {
    title: "Our song",
    note: "A little space for the song that feels like us.",
    youtubeEmbedUrl: "",
  },
  voiceMemo: { src: "", title: "A note in my voice" },
  mapLabel: "Places for a future day out",
  locations: [
    { label: "A flower-market morning", lat: 3.147, lng: 101.695, photo: 0 },
    { label: "A coffee stop", lat: 3.141, lng: 101.697, photo: 1 },
    { label: "A picnic in the park", lat: 3.143, lng: 101.684, photo: 3 },
  ],
  finalMessage:
    "You have opened every little thing I tucked away. Keep the flowers, my love. There will always be room for more memories.",
};
export const recipient =
  config.recipientName === "[HER NAME]" ? "my love" : config.recipientName;
export const sender =
  config.senderName === "[MY NAME]" ? "me" : config.senderName;
