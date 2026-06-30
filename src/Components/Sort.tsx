interface Props {
  onSort: (value: string) => void;
}

const Sort = ({ onSort }: Props) => {
  return (
    <div className="sort-box">
      <select onChange={(e) => onSort(e.target.value)}>
        <option value="">Sort By</option>
        <option value="name">Name (A-Z)</option>
        <option value="rating">Highest Rating</option>
      </select>
    </div>
  );
};

export default Sort;