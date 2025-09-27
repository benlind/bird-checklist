import { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../../app/store'
import { add } from '../birdList/birdListSlice'

export default function Birdodex() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const allBirds = useSelector((state: RootState) => state.birdodex.allBirds)
  const myBirds = useSelector((state: RootState) => state.birdList.list)
  const dispatch = useDispatch()

  function openDialog() {
    if (!dialogRef.current) return
    dialogRef.current.showModal()
  }
  function closeDialog() {
    if (!dialogRef.current) return
    dialogRef.current.close()
  }

  function addToList(birdName: string) {
    dispatch(
      add({
        name: birdName,
        checked: true,
      }),
    )
  }

  function birdInList(birdName: string) {
    return myBirds.some((bird) => bird.name === birdName)
  }

  return (
    <>
      <button onClick={openDialog}>Open the Birdodex 📖</button>
      <dialog ref={dialogRef}>
        <h1>Birdodex</h1>

        <ul>
          {allBirds.map((bird) => (
            <li key={bird.name}>
              {bird.name}
              <button
                onClick={() => addToList(bird.name)}
                disabled={birdInList(bird.name)}
              >
                {birdInList(bird.name) ? '✅' : 'Add to Checklist'}
              </button>
            </li>
          ))}
        </ul>

        <button onClick={closeDialog}>Close</button>
      </dialog>
    </>
  )
}
