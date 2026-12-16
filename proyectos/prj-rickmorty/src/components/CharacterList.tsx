import type { Character } from '../types/character';
import CharacterCard from './CharacterCard';

type CharacterListProps = {
  characters: Character[];
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
  onRevive: (id: number) => void;
};

const CharacterList = ({ characters, onSelect, onDelete, onRevive }: CharacterListProps) => {
  return (
    <div>
      {characters.length > 0 ? (
        <p>{characters.length} personajes</p>
      ) : (
        <p>Ningún personaje coincide.</p>
      )}
      <ul className="p-4">
        {characters.map((character) => (
          <CharacterCard
            key={character.id}
            character={character}
            onSelect={onSelect}
            onDelete={onDelete}
            onRevive={onRevive}
          />
        ))}
      </ul>
    </div>
  );
};

export default CharacterList;
