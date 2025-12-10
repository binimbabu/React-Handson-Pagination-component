import { useState, useEffect } from "react";

function App() {
  var [page, setPage] = useState(1);
  var [data, setData] = useState([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts?_limit=10&_page=${page}`)
      .then((res) => res.json())
      .then(setData);
  }, [page]);

  return (
    <div>
      <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
        Previous
      </button>
      <button onClick={() => setPage((n) => n + 1)}>Next</button>
      <ul>
        {data.map((value) => {
          return <li key={value.id}>{value.title}</li>;
        })}
      </ul>
    </div>
  );
}

export default App;
