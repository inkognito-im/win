import SearchBar from "../SearchBar";

export default function SearchBarExample() {
  const handleSearch = (query: string) => {
    console.log("Search triggered:", query);
  };

  return (
    <div className="p-8 bg-background">
      <SearchBar onSearch={handleSearch} />
    </div>
  );
}
