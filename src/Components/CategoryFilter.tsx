interface Props {
  onCategorySelect: (category: string) => void;
}

const categories = [
  "All",
  "Breakfast",
  "Lunch",
  "Dinner",
  "Snack",
];

const CategoryFilter = ({ onCategorySelect }: Props) => {
  return (
    <div className="filter-container">
      {categories.map((item) => (
        <button
          key={item}
          onClick={() => onCategorySelect(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;