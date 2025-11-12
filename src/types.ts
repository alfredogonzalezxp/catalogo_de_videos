export interface Movie {
  id: number;
  title: string;
  release_date: string;
  poster_path: string;
  // Añadimos estas otras por si las quieres usar en el futuro
  overview: string;
  vote_average: number;
}
