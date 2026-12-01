export type Genre = 'Drama' | 'Comedia' | 'Terror';

export type Movie = {
  id: number;
  title: string;
  year: number;
  genre: Genre;
  minutes: number;
  rating: number;
};
