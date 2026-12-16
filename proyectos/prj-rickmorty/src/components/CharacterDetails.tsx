import { useEffect, useState } from 'react';
import type { Character } from '../types/character';
import { getCharacter } from '../services/charactersApi';

type CharacterDetailsProps = {
  id: number;
  onClose: () => void;
};

const CharacterDetails = ({ id, onClose }: CharacterDetailsProps) => {
  const [character, setCharacter] = useState<Character | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    getCharacter(id, controller.signal)
      .then((data) => setCharacter(data))
      .catch((err) => {
        if (!controller.signal.aborted)
          setError(err instanceof Error ? err.message : 'Error desconocido');
      });
    return () => controller.abort();
  }, [id]);
  return (
    <div>
      <button onClick={onClose} type="button">
        Volver
      </button>
      {error && <p>{error}</p>}
      {character && (
        <div>
          <img src={`${character.image}`} alt={character.name} />
          <h2>{character.name}</h2>
          <p>{character.species}</p>
          <p>{character.status}</p>
        </div>
      )}
    </div>
  );
};
export default CharacterDetails;
