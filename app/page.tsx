'use client';

import { useQueryState } from 'nuqs';
import { useQuery } from '@tanstack/react-query';
import { CharacterCard } from '@/components/character-card';
import { CharacterFilters } from '@/components/character-filters';
import { apolloClient } from '@/lib/apollo-client';
import { gql } from '@apollo/client';

// GraphQL query - can be replaced with generated query after running codegen
// To use codegen: run `npm run codegen` and import from '@/gql'
const GET_CHARACTERS = gql`
  query Characters($filter: CharacterFilterInput) {
    characters(filter: $filter) {
      id
      image
      name
      status
      gender
      description
    }
  }
`;

type CharacterFilterInput = {
  status?: 'ALIVE' | 'DEAD' | 'UNKNOWN' | null;
  gender?: 'MALE' | 'FEMALE' | 'UNKNOWN' | null;
  search?: string | null;
};

export default function Home() {
  const [status] = useQueryState('status', {
    defaultValue: null,
    parse: (value: string | null) => (value === 'null' ? null : value),
  });

  const [gender] = useQueryState('gender', {
    defaultValue: null,
    parse: (value: string | null) => (value === 'null' ? null : value),
  });

  const [search] = useQueryState('search', {
    defaultValue: '',
  });

  const filter: CharacterFilterInput = {
    status: status ? (status as 'ALIVE' | 'DEAD' | 'UNKNOWN') : undefined,
    gender: gender ? (gender as 'MALE' | 'FEMALE' | 'UNKNOWN') : undefined,
    search: search || undefined,
  };

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['characters', filter],
    queryFn: async () => {
      const result = await apolloClient.query({
        query: GET_CHARACTERS,
        variables: { filter },
        fetchPolicy: 'network-only',
      });
      return result.data.characters;
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Character Management
          </h1>
          <p className="text-gray-600">
            Browse and filter characters from various dimensions
          </p>
        </header>

        <CharacterFilters onFilterChange={() => refetch()} />

        {isLoading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md mb-6">
            <p className="font-semibold">Error loading characters</p>
            <p className="text-sm">{error.message}</p>
          </div>
        )}

        {!isLoading && !error && data && (
          <>
            {data.length === 0 ? (
              <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <p className="text-gray-600 text-lg">
                  No characters found matching your filters.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-4 text-gray-600">
                  Showing {data.length} character{data.length !== 1 ? 's' : ''}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data.map((character) => (
                    <CharacterCard key={character.id} character={character} />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
