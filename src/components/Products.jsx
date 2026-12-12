
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import API_URL from "../config";

function Products() {
  const [coffees, setCoffees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // GET: Fetch coffee products from the backend
  useEffect(() => {
    fetch(`${API_URL}/coffee`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch coffee products");
        }

        return response.json();
      })
      .then((data) => setCoffees(data))
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, []);

  // Filter coffee products based on search input
  const filteredCoffees = coffees.filter((coffee) => {
    const search = searchTerm.toLowerCase();

    return (
      coffee.name.toLowerCase().includes(search) ||
      coffee.origin.toLowerCase().includes(search) ||
      coffee.category.toLowerCase().includes(search)
    );
  });

  if (loading) {
    return <p>Loading our coffee collection...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <section className="featured">
      <div className="section-heading">
        <div>
          <p className="eyebrow">CURATED FOR YOU</p>
          <h2>Explore Our Coffee Collection</h2>
        </div>
      </div>

      <input
        type="text"
        placeholder="Search coffee by name, origin or roast..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        className="search-input"
      />

      <div className="product-grid">
        {filteredCoffees.length > 0 ? (
          filteredCoffees.map((coffee) => (
            <ProductCard key={coffee.id} coffee={coffee} />
          ))
        ) : (
          <p>No coffee products found.</p>
        )}
      </div>
    </section>
  );
}

export default Products;
