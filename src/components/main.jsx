import React, { useState } from 'react'

export const Main = () => {
  const [phonenumber, setphonenumber] = useState("")

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log("Submitted:", phonenumber)
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={phonenumber}
          onChange={(event) => setphonenumber(event.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}
