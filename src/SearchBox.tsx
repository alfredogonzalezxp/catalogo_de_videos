interface SearchBoxProps {
    searchValue: string;
    setSearchValue: (value: string) => void;
}

const SearchBox = (props: SearchBoxProps) => {
    return (
        <div className="w-full sm:w-auto">
            <input
                className="w-full bg-slate-700 text-white rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
                value={props.searchValue}
                onChange={(event) => props.setSearchValue(event.target.value)}
                placeholder="Escribe para buscar..."
            ></input>
        </div>
    );
};

export default SearchBox;