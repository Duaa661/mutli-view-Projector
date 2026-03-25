import React from 'react'

const Topbar = ({ users }: { users: User[] }) => {
  return (
    <div style={{ marginBottom: "20px", fontWeight: "bold" }}>
      {users.length} people are viewing this board
    </div>      

  )
}

export default Topbar
