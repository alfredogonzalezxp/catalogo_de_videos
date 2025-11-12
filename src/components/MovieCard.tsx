import type { Movie } from "../types";

interface MovieCardProps {
    movie: Movie;
    onClick: (id: number) => void;
}

const MovieCard = ({ movie, onClick }: MovieCardProps) => {
    // TMDB devuelve la ruta parcial del póster, hay que completarla
    const poster = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "https://via.placeholder.com/500x750?text=No+Image";

    return (
        <div
            className="bg-slate-800 rounded-lg overflow-hidden shadow-lg hover:shadow-red-600/50 transition-all duration-300 ease-in-out group cursor-pointer hover:-translate-y-2"
            onClick={() => onClick(movie.id)}
        >
            <img src={poster} alt={movie.title} className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-300" />
            <div className="p-4">
                <h3 className="font-bold text-md truncate" title={movie.title}>{movie.title}</h3>
                <p className="text-slate-200 text-sm">{movie.release_date?.substring(0, 4)}</p>
            </div>
        </div>
    );
};

export default MovieCard;
