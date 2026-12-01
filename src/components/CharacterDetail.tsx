import type { Character } from '../types'
import { getImageUrl } from '../api/simpsons'

interface Props {
  character: Character
  onClose: () => void
}

export default function CharacterDetail({ character, onClose }: Props) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose}>✕</button>
        <img src={getImageUrl(character.portrait_path)} alt={character.name} />
        <h2>{character.name}</h2>
        <p><strong>Ocupación:</strong> {character.occupation}</p>
        <p><strong>Edad:</strong> {character.age ?? 'Desconocida'}</p>
        <p><strong>Género:</strong> {character.gender}</p>
        <p><strong>Estado:</strong> {character.status}</p>

        {character.phrases?.length > 0 && (
          <>
            <h3>Frases</h3>
            <ul>
              {character.phrases.slice(0, 5).map((frase, i) => (
                <li key={i}>"{frase}"</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}
