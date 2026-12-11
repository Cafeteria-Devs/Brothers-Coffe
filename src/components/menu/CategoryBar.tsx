import { MENU_CATEGORIES, MenuCategory } from "../../utils/productHelpers";

interface CategoryBarProps {
  selectedCategory: MenuCategory;
  onSelectCategory: (category: MenuCategory) => void;
}

const CategoryBar = ({ selectedCategory, onSelectCategory }: CategoryBarProps) => {
  return (
    <nav className="cardapio-categorias" aria-label="Filtrar produtos por categoria">
      {MENU_CATEGORIES.map((category) => {
        const isActive = selectedCategory === category;
        return (
          <button
            key={category}
            type="button"
            className={`categoria-btn ${isActive ? "active" : ""}`}
            onClick={() => onSelectCategory(category)}
            aria-pressed={isActive}
          >
            {category}
          </button>
        );
      })}
    </nav>
  );
};

export default CategoryBar;
