import { useEffect, useState } from "react";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import { initialProducts } from "../data/initialProducts";
import { getProducts, initProducts } from "../services/productService";
import type { Product } from "../types/Product";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState<string>("");
  const navigate = useNavigate();

  useEffect(() => {
    initProducts(initialProducts);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProducts(getProducts());
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddProduct = () => {
    navigate('/edit-product');
  };

  return (
    <>
      <Header search={search} setSearch={setSearch} />

      <main className="product-grid">
        {filteredProducts.length === 0 ? (
          <div className="empty-state">
            <p>No products found</p>
            <button
              className="add-btn"
              onClick={handleAddProduct}
            >
              + Add Your First Product
            </button>
          </div>
        ) : (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </main>
    </>
  );
}

export default Home;
