import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../../app/store'
import { add, remove, toggle } from './birdListSlice'

export default function Checklist() {
  const birds = useSelector((state: RootState) => state.birdList.list)
  const dispatch = useDispatch()

  function handleSubmit(formData: FormData) {
    const name = formData.get('name') as string
    dispatch(add({ name }))
  }

  return (
    <>
      <form action={handleSubmit}>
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
              onChange={() => dispatch(toggle(bird.name))}
            />
            <label htmlFor={`bird-${bird.name}`}>{bird.name}</label>
            <button onClick={() => dispatch(remove(bird.name))}>Remove</button>
          </li>
        ))}
      </ul>

      <p>
        You have seen <strong>{birds.length}</strong> bird
        {birds.length === 1 ? '' : 's'}
        {birds.length > 0 && '!'}
      </p>
    </>
  )
}
