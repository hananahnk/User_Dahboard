import { useEffect, useState } from "react";
import UserCard from "./components/UserCard";
import "./App.css";

interface User {
  id: number;
  name: string;
  email: string;
  company: { name: string };
  address: { city: string };
}

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name"); // NEW: state for sorting
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data: User[]) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // NEW: Filter by multiple fields
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase()) ||
    user.company.name.toLowerCase().includes(search.toLowerCase()) ||
    user.address.city.toLowerCase().includes(search.toLowerCase())
  );

  // NEW: Sort users
  const sortedUsers = [...filteredUsers].sort((a, b) =>
    sortBy === "name"
      ? a.name.localeCompare(b.name)
      : a.company.name.localeCompare(b.company.name)
  );

  return (
    <div className="app-container">
      <h1>User Dashboard</h1>

      <input
        type="text"
        placeholder="Search by name, email, company or city..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {/* NEW: Sorting Dropdown */}
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="sort-dropdown"
      >
        <option value="name">Sort by Name</option>
        <option value="company">Sort by Company</option>
      </select>

      {loading ? (
        // NEW: Loading Skeleton
        <div className="users-grid">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="user-card skeleton"></div>
          ))}
        </div>
      ) : (
        <div className="users-grid">
          {sortedUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}
