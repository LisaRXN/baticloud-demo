interface SearchBarProps {
    search: string,
    setSearch: React.Dispatch<React.SetStateAction<string>>
    placeholder: string
}

const SearchBar = ({search, setSearch, placeholder }: SearchBarProps) => {

  return (
    <div className="border border-zinc-300 rounded-lg flex items-center gap-2 px-2 h-[45px] w-full md:w-[400px]">
      <i className="fa-solid fa-magnifying-glass" />
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={placeholder}
        className="placeholder:text-mygrey placeholder:text-sm w-full border-none focus:outline-none focus:none focus:none"
      />
    </div>
  );
};

export default SearchBar;
