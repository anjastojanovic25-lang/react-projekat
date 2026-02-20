import { useNavigate } from "react-router-dom";
import SearchBar from "./SearchBar";

interface HeaderProps {
  search: string;
  setSearch: (value: string) => void;
}

export default function Header({ search, setSearch }: HeaderProps) {
  const navigate = useNavigate();

  const handleAddProduct = () => {
    navigate('/edit-product');
  };

  return (
    <header className="header">
      <h1>Cosmetic Products</h1>

      <div className="header-actions">
        <SearchBar value={search} onChange={setSearch} />
        <button className="add-btn" onClick={handleAddProduct}>
          + Add New Product
        </button>
      </div>
    </header>
  );
}