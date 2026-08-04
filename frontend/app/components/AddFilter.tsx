function Filter({ filter, setFilter }) {
    return (
        <div style={{ marginTop: "20px" , display: "flex", gap: "20px" , marginLeft:"80px" }}>
            <button onClick={() => setFilter("all") } className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                All
            </button>

            <button
                onClick={() => setFilter("completed")}
                className= 'bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700'
            >
                Completed
            </button>

            <button
                onClick={() => setFilter("pending")}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 "
            >
                Pending
            </button>
        </div>
    );
}

export default Filter;