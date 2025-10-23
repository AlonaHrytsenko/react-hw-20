import { useSelector } from 'react-redux'

export const UserList = () => {
  const users = useSelector((state) => state.users.users)

  return (
    <div style={{ padding: '20px' }}>
      <h2>User List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id} style={{ marginBottom: '10px' }}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  )
}
