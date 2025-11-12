interface SearchBoxProps {
    searchValue: string;
    setSearchValue: (value: string) => void;
    handleSearch: (event: React.FormEvent) => void;
}

const SearchBox = (props: SearchBoxProps) => {
    return (
        <form onSubmit={props.handleSearch} className="w-full sm:w-auto flex items-center gap-2">
            <input
                className="flex-grow bg-slate-700 text-white rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-600 transition-shadow"
                value={props.searchValue}
                onChange={(event) => props.setSearchValue(event.target.value)}
                placeholder="Busca tu película favorita..."
            />
            <button 
                type="submit" 
                className="flex items-center justify-center bg-red-700 text-white font-bold py-2 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-all duration-300 ease-in-out transform hover:scale-105"
                aria-label="Buscar película"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 hidden sm:inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>Buscar</span>
            </button>
        </form>
    );
};

export default SearchBox;
