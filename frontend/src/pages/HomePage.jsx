import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchFoodsApi } from "../api/foodApi";
import HeroBanner from "../components/menu/HeroBanner";
import CategoryFilter from "../components/menu/CategoryFilter";
import FoodCard from "../components/menu/FoodCard";
import Spinner from "../components/common/Spinner";

const DEFAULT_CATEGORIES = [
  "Starters",
  "Mains",
  "Pizzas",
  "Burgers",
  "Desserts",
  "Beverages",
];

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const query = searchParams.get("search") || "";
    if (query !== searchTerm) setSearchTerm(query);
    // Only react to external URL changes, not local typing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  useEffect(() => {
    let ignore = false;

    const loadFoods = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchFoodsApi({
          category: selectedCategory,
          search: searchTerm,
        });
        if (!ignore) {
          setFoods(data.foods || []);
          if (data.categories?.length) {
            setCategories(data.categories);
          }
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.message ||
              "Unable to load the menu right now. Please check if the backend server is running."
          );
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    const timer = setTimeout(loadFoods, 200);
    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [selectedCategory, searchTerm]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    if (value) {
      setSearchParams({ search: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <div>
      <HeroBanner />

      <div className="menu-heading">
        <div>
          <span className="section-eyebrow">Order from MealWitch</span>
          <h2>Explore the menu</h2>
        </div>
      </div>

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
      />

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <Spinner label="Loading fresh dishes..." />
      ) : foods.length === 0 ? (
        <div className="center-state">
          <h3>No dishes match your filter</h3>
          <p>Try clearing your search or choosing another category.</p>
        </div>
      ) : (
        <section className="food-grid" aria-label="Menu Items">
          {foods.map((food) => (
            <FoodCard key={food._id} food={food} />
          ))}
        </section>
      )}
    </div>
  );
}
