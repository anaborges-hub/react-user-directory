import { useState, useEffect } from "react";
import SearchInput from "./SearchInput";
import UserList from "./UserList";

function App() {
  // useState manages our data, loading and error states
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  // runs the fetch once when the component mounts (that's what the empty [] means)
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Something went wrong, please try again.");
        setLoading(false);
      });
  }, []);

  // filteredUsers is derived from users — we don't mutate the original array, we filter it
  const filteredUsers = users.filter((user) =>
    // search state tracks what the user types
    // toLowerCase() on both sides makes the search case-insensitive
    user.name.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Users</h1>
      {/* 
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        map to loop over the array and return JSX for each user 
        {filteredUsers.map((user) => (
          // key={user.id} is important — React uses it to track list items efficiently (Antony specifically mentioned this!)
          <li key={user.id}>
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))}
      </ul>
      */}
      <SearchInput search={search} onSearch={setSearch} />
      <UserList users={filteredUsers} />
    </div>
  );
}

export default App;
