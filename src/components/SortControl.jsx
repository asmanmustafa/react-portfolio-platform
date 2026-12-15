function SortControl({ sortOrder, onSortChange }) {
  return (
    <div className="sort-field">
      <label htmlFor="project-sort">Sort by</label>
      <select
        id="project-sort"
        value={sortOrder}
        onChange={(event) => onSortChange(event.target.value)}
      >
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="title">Title A–Z</option>
      </select>
    </div>
  );
}

export default SortControl;
