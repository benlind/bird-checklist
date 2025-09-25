import { useState } from 'react'

interface Bird {
  name: string
  checked: boolean
}

export default function Checklist() {
  const [birds, setBirds] = useState<Bird[]>([
    {
      name: 'Belted Kingfisher',
      checked: false,
    },
    {
      name: 'Mountain Chickadee',
      checked: true,
    },
  ])

  function add(formData: FormData) {
    const name = formData.get('name') as string

    setBirds([
      ...birds,
      {
        name,
        checked: false,
      },
    ])
  }

  function remove(name: Bird['name']) {
    setBirds(birds.filter((bird) => bird.name !== name))
  }

  function toggle(name: Bird['name']) {
    setBirds(
      birds.map((bird) => {
        if (bird.name === name) {
          return {
            ...bird,
            checked: !bird.checked,
          }
        }
        return bird
      }),
    )
  }

  return (
    <>
      <form action={add}>
        <input
          type="text"
          name="name"
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {birds.map((bird) => (
          <li key={bird.name}>
            <input
              type="checkbox"
              id={`bird-${bird.name}`}
              checked={bird.checked}
              onChange={() => toggle(bird.name)}
            />
            <label htmlFor={`bird-${bird.name}`}>{bird.name}</label>
            <button onClick={() => remove(bird.name)}>Remove</button>
          </li>
        ))}
      </ul>
    </>
  )
}
