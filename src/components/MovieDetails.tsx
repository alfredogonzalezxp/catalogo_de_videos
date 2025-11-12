import type { Movie } from "../types";

interface MovieDetailsProps {
    movie: Movie;
    onClose: () => void;
}

const MovieDetails = ({ movie, onClose }: MovieDetailsProps) => {
    const poster = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "https://via.placeholder.com/500x750?text=No+Image";

    // Evita que el clic en el contenido del modal lo cierre
    const handleModalContentClick = (e: React.MouseEvent) => {
        e.stopPropagation();
    };

    return (
        <div
            className="fixed inset-0 bg-slate-900 bg-opacity-80 flex justify-center items-center z-50 p-4"
            onClick={onClose} // Cierra el modal al hacer clic en el fondo
        >
            <div
                className="bg-slate-800 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto flex flex-col md:flex-row gap-8 p-8 relative"
                onClick={handleModalContentClick}
            >
                {/* Botón de cierre */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
                    aria-label="Cerrar"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <img src={poster} alt={movie.title} className="w-full md:w-1/3 h-auto object-cover rounded-lg" />

                <div className="flex flex-col gap-4">
                    <h2 className="text-3xl font-bold text-white">{movie.title}</h2>
                    <div className="flex items-center gap-4 text-slate-400">
                        <span>⭐ {movie.vote_average.toFixed(1)} / 10</span>
                        <span>📅 {movie.release_date}</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">{movie.overview || "No hay descripción disponible."}</p>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;