export type Status = 'Alive' | 'Dead' | 'unknown';

export type Character = {
  id: number;
  name: string;
  status: Status;
  species: string;
  image: string;
};

// Lo que se puede elegir en el desplegable
export type StatusFilter = 'all' | Status;
