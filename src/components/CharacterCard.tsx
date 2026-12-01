import type { Character } from '../types'
import { getImageUrl } from '../api/simpsons'

interface Props {
  character: Character
  onSelect: (character: Character) => void
}

export default function CharacterCard({ character, onSelect }: Props) {
  return (
    <button className="card" onClick={() => onSelect(character)}>
      <img
        src={getImageUrl(character.portrait_path)}
        alt={character.name}
        onError={(e) => { e.currentTarget.src = '/vite.svg' }}
      />
      <h3>{character.name}</h3>
      <p>{character.occupation}</p>
    </button>
  )
}
