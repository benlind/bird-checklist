import { useState } from 'react'

type Bird = {
  name: string
  checked: boolean
}

export default function Checklist() {
  const [birds, setBirds] = useState<Bird[]>([
    {
      name: 'Belted Kingfisher',
      checked: false,
    },
  ])

  return (
    <>
      <form>
        <input
          type="text"
          value="123"
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {birds.map((bird) => (
          <li key={bird.name}>{bird.name}</li>
        ))}
      </ul>
    </>
  )
}
