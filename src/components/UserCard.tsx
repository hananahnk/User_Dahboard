import "./UserCard.css";

interface UserProps {
  user: {
    name: string;
    email: string;
    company: { name: string };
    address: { city: string };
  };
}

export default function UserCard({ user }: UserProps) {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Company:</strong> {user.company.name}</p>
      <p><strong>City:</strong> {user.address.city}</p>
    </div>
  );
}
