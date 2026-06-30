interface Props {
  onCuisineSelect: (cuisine: string) => void;
}

const cuisines = [
  "All",
  "Italian",
  "Indian",
  "Chinese",
  "Mexican",
];

const CuisineFilter = ({ onCuisineSelect }: Props) => {
  return (
    <div className="filter-container">
      {cuisines.map((item) => (
        <button
          key={item}
          onClick={() => onCuisineSelect(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default CuisineFilter;