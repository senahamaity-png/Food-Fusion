import { useState } from "react";

interface Props {
  onSearch: (text: string) => void;
}

const Search = ({ onSearch }: Props) => {
  const [search, setSearch] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);
    onSearch(value);
  };

  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Search Recipe..."
        value={search}
        onChange={handleChange}
      />
    </div>
  );
};

export default Search;