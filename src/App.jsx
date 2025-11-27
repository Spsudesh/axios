import React, {  useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [posts, setPosts] = useState([]);

  // // Fetch API data when component loads
  // useEffect(() => {
  //   fetch("https://jsonplaceholder.typicode.com/posts")
  //     .then((response) => response.json())
  //     .then((data) => setPosts(data))
  //     .catch((err) => console.log("Error:", err));
  // }, []);




  useEffect( ()=>
  {
    axios.get("https://jsonplaceholder.typicode.com/posts")
      .then((response) => 
        {
        setPosts(response.data);
         })
}, []
)

  return (
    <div style={{ padding: "20px" }}>
      <h1>Fetch API Example</h1>

      {posts.length === 0 ? (
        <p>Loading posts...</p>
      ) : (
        posts.slice(0, 10).map((p) => (
          <div key={p.id} style={{ marginBottom: "15px", border: "1px solid #ccc", padding: "10px" }}>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
