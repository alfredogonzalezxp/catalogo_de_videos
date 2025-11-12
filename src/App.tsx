import { useState, useEffect } from 'react';
import MovieList from './components/MovieList';
import SearchBox from './components/SearchBox';
import Loader from './components/Loader';
import MovieDetails from './components/MovieDetails';
import type { Movie } from './types';

const App = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  // RECUERDA: Reemplaza 'TU_API_KEY' con tu clave de API de OMDb
  const API_KEY = 'fe9732640b18daed6d7829eadf10b2c3';
  /*
  usuario:alfredogonzalezxp
  contraseña: alfredo8

  */

  const getPopularMovies = async () => {
    setIsLoading(true);
    const url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=es-ES`;

    try {
      const response = await fetch(url);
      const responseJson = await response.json();

      if (responseJson.results) {
        setMovies(responseJson.results);
      } else {
        setMovies([]);
      }
    } catch (error) {
      console.error("Error al obtener las películas populares:", error);
      setMovies([]);
    } finally {
      setIsLoading(false);
    }
  };
  const getMovieRequest = async (searchValue: string) => {
    setIsLoading(true);
    // URL para la API de TMDB (The Movie Database)
    const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${searchValue}&language=es-ES`;

    try {
      const response = await fetch(url);
      const responseJson = await response.json();

      if (responseJson.results) {
        setMovies(responseJson.results);
      } else {
        setMovies([]);
      }
    } catch (error) {
      console.error("Error al obtener las películas:", error);
      setMovies([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    if (searchValue) {
      getMovieRequest(searchValue);
    } else {
      getPopularMovies();
    }
  };

  const getMovieDetails = async (movieId: number) => {
    setIsLoading(true);
    const url = `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}&language=es-ES`;

    try {
      const response = await fetch(url);
      const movieDetails = await response.json();
      setSelectedMovie(movieDetails);
    } catch (error) {
      console.error("Error al|   obtener los detalles de la película:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseDetails = () => {
    setSelectedMovie(null);
  };

  useEffect(() => {
    getPopularMovies();
  }, []);

  return (
    <div className='bg-slate-900 text-white min-h-screen font-sans'>
      <div className="container mx-auto px-4">
        <header className='py-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-slate-700'>
          <h1 className='text-3xl md:text-4xl font-bold text-red-600 tracking-wider'>
            CineCatálogo
          </h1>
          <SearchBox searchValue={searchValue} setSearchValue={setSearchValue} handleSearch={handleSearch} />
        </header>
        <main className='py-8'>
          {isLoading && <Loader />}
          <MovieList movies={movies} onMovieClick={getMovieDetails} />
        </main>

        {selectedMovie && (
          <MovieDetails movie={selectedMovie} onClose={handleCloseDetails} />
        )}
      </div>
    </div>
  );
};

export default App;
