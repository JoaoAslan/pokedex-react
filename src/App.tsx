import './styles/global.css';

import Header from './components/Header/Header';
import PokemonList from './components/PokemonList/PokemonList';
import PokemonCard from './components/PokemonCard/PokemonCard';
import Loading from './components/Loading/Loading';
import ErrorNoResult from './components/ErrorNoResult/ErrorNoResult';

import usePokemons from './hooks/usePokemons';
import { initPokemonListCache, initPokemonTypeListCache, initPokmeonGenListCache } from './utils/cache';

import type { Pokemon } from './types/pokemon';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    initPokemonTypeListCache();
    initPokemonListCache();
    initPokmeonGenListCache();
  }, []);

  const {
        pokemonsVisible,
        searchTerm,
        setSearchTerm,
        showLoading,
        hasMore,
        sentinelRef
   } = usePokemons();


  return (
    <>
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {showLoading && <Loading />}

      {!showLoading && pokemonsVisible.length === 0 && <ErrorNoResult />}

      {!showLoading && pokemonsVisible.length > 0 && (
        <PokemonList>
          {pokemonsVisible.map((p: Pokemon) => (
            <PokemonCard
              key={p.id}
              id={p.id}
              name={p.name}
              types={p.types}
              sprite={p.sprite}
            />
          ))}
        </PokemonList>
      )}
      {hasMore && <div ref={sentinelRef} style={{ height: 1 }}></div>}
    </>
  );
}

export default App;