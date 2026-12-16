
import { useState } from "react";
import { Search, MapPin } from "lucide-react";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSearch = () => {
    const trimmedCity = city.trim();

    if (!trimmedCity) return;

    if (trimmedCity.length < 2) {
      alert("Please enter at least 2 characters.");
      return;
    }

    onSearch(trimmedCity);
  };

  return (
    <div className="search-container">
      <div className="search-box">
        <MapPin size={20} />

        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
        />

        <button onClick={handleSearch}>
          <Search size={20} />
          Search
        </button>
      </div>
    </div>
  );
}

export default SearchBar;
