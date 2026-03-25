import React from 'react'

const Avatar = ({ user }: { user: User }) => {
  return (
      <div className='avatar'
    style={{ backgroundColor: user.color }}
      >
    {user.name}  
    </div>
  )
}

export default Avatar
