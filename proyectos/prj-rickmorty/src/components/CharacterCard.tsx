import type { Character } from '../types/character';

type CharacterCardProps = {
  character: Character;
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
  onRevive: (id: number) => void;
};

const CharacterCard = ({ character, onSelect, onDelete, onRevive }: CharacterCardProps) => {
  return (
    <li>
      <button type="button" onClick={() => onSelect(character.id)}>
        <img src={`${character.image}`} alt={character.name} />
        <h2>{character.name}</h2>
        <p>
          {character.species} - {character.status}
        </p>
      </button>
      <button type="button" onClick={() => onDelete(character.id)}>
        Eliminar
      </button>

      {character.status !== 'Alive' && (
        <button type="button" onClick={() => onRevive(character.id)}>
          Resucitar
        </button>
      )}
    </li>
  );
};

export default CharacterCard;
