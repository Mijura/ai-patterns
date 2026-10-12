export type Book = {
  title: string;
  author: string;
  url: string;
  cover: string;
  coverWidth: number;
  coverHeight: number;
};

export const books: Book[] = [
  {
    title: "Domain-Driven Design: Tackling Complexity in the Heart of Software",
    author: "Eric Evans",
    url: "https://www.amazon.com/dp/0321125215",
    cover: "/books/domain-driven-design.jpg",
    coverWidth: 356,
    coverHeight: 500,
  },
  {
    title: "The Evolution of New Markets",
    author: "Paul Geroski",
    url: "https://www.amazon.com/dp/0199248893",
    cover: "/books/evolution-of-new-markets.jpg",
    coverWidth: 314,
    coverHeight: 500,
  },
  {
    title: "Bandwagon Effects in High-Technology Industries",
    author: "Jeffrey H. Rohlfs",
    url: "https://www.amazon.com/dp/0262681382",
    cover: "/books/bandwagon-effects.jpg",
    coverWidth: 333,
    coverHeight: 500,
  },
];
