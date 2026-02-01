const FilterControls = ({ filter, setFilter }) => {
  return (
    <div style={{ margin: "10px 0" }}>
      <button
        onClick={() => setFilter("all")}
        disabled={filter === "all"}
      >
        All
      </button>

      <button
        onClick={() => setFilter("active")}
        disabled={filter === "active"}
      >
        Active
      </button>

      <button
        onClick={() => setFilter("completed")}
        disabled={filter === "completed"}
      >
        Completed
      </button>
    </div>
  );
};

export default FilterControls;
