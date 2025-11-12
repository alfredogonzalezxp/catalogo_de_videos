import type { Movie } from "../types";
import MovieCard from "./MovieCard";

interface MovieListProps {
    movies: Movie[];
    onMovieClick: (id: number) => void;
}

const MovieList = ({ movies, onMovieClick }: MovieListProps) => {
    if (movies.length === 0) {
        return <p className="text-center text-slate-400 mt-10">No se encontraron películas.</p>;
    }

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} onClick={onMovieClick} />
            ))}
        </div>
    );
};

export default MovieList;
