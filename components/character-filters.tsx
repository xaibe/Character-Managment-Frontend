'use client';

import { useQueryState } from 'nuqs';

type Status = 'ALIVE' | 'DEAD' | 'UNKNOWN';
type Gender = 'MALE' | 'FEMALE' | 'UNKNOWN';

type CharacterFiltersProps = {
  onFilterChange?: () => void;
};

export function CharacterFilters({ onFilterChange }: CharacterFiltersProps) {
  const [status, setStatus] = useQueryState('status', {
    defaultValue: null,
    parse: (value: string | null) => (value === 'null' ? null : value),
    serialize: (value: string | null) => value || 'null',
  });

  const [gender, setGender] = useQueryState('gender', {
    defaultValue: null,
    parse: (value: string | null) => (value === 'null' ? null : value),
    serialize: (value: string | null) => value || 'null',
  });

  const [search, setSearch] = useQueryState('search', {
    defaultValue: '',
    debounce: 300,
  });

  const handleStatusChange = (value: string) => {
    const newStatus = value === 'all' ? null : (value as Status);
    setStatus(newStatus);
    onFilterChange?.();
  };

  const handleGenderChange = (value: string) => {
    const newGender = value === 'all' ? null : (value as Gender);
    setGender(newGender);
    onFilterChange?.();
  };

  const handleSearchChange = (value: string) => {
    setSearch(value || null);
    onFilterChange?.();
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Filters</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor="status"
            className="block text-sm font-medium text-black mb-2"
          >
            Status
          </label>
          <select
            id="status"
            value={status || 'all'}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All</option>
            <option value="ALIVE">Alive</option>
            <option value="DEAD">Dead</option>
            <option value="UNKNOWN">Unknown</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="gender"
            className="block text-sm font-medium text-black mb-2"
          >
            Gender
          </label>
          <select
            id="gender"
            value={gender || 'all'}
            onChange={(e) => handleGenderChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="UNKNOWN">Unknown</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="search"
            className="block text-sm font-medium text-black mb-2"
          >
            Search (Name/Description)
          </label>
          <input
            id="search"
            type="text"
            value={search || ''}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search characters..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </div>
  );
}

