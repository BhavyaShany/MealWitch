import { Search } from "lucide-react";

export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
  searchTerm,
  onSearchChange,
}) {
  const allOptions = ["All", ...categories];

  return (
    <div className="menu-toolbar">
      <div className="category-pills" role="tablist" aria-label="Food Categories">
        {allOptions.map((category) => (
          <button
            key={category}
            type="button"
            className={`category-pill ${selectedCategory === category ? "active" : ""}`}
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="search-box">
        <Search size={17} className="search-box-icon" />
        <input
          type="search"
          placeholder="Search dishes or ingredients..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search food menu"
        />
      </div>
    </div>
  );
}
