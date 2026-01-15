import Image from 'next/image';

export type Character = {
  id: string;
  image: string;
  name: string;
  status: 'ALIVE' | 'DEAD' | 'UNKNOWN';
  gender: 'MALE' | 'FEMALE' | 'UNKNOWN';
  description: string;
};

type CharacterCardProps = {
  character: Character;
};

const statusColors = {
  ALIVE: 'bg-green-100 text-green-800 border-green-200',
  DEAD: 'bg-red-100 text-red-800 border-red-200',
  UNKNOWN: 'bg-gray-100 text-gray-800 border-gray-200',
};

const genderColors = {
  MALE: 'bg-blue-100 text-blue-800 border-blue-200',
  FEMALE: 'bg-pink-100 text-pink-800 border-pink-200',
  UNKNOWN: 'bg-gray-100 text-gray-800 border-gray-200',
};

export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
      <div className="relative w-full h-64">
        <Image
          src={character.image}
          alt={character.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {character.name}
        </h3>
        <div className="flex flex-wrap gap-2 mb-3">
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium border ${statusColors[character.status]}`}
          >
            {character.status}
          </span>
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium border ${genderColors[character.gender]}`}
          >
            {character.gender}
          </span>
        </div>
        <p className="text-sm text-gray-600 line-clamp-3">
          {character.description}
        </p>
      </div>
    </div>
  );
}

