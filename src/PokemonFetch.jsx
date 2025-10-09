import React, { useState, useEffect } from 'react';

function PokemonFetcher({ pokemonName = '1000' }) {
  // 1. Estados para almacenar los datos, la carga y el error
  const [pokemonData, setPokemonData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. useEffect para ejecutar la solicitud de datos
  useEffect(() => {
    const fetchPokemon = async () => {
      // Reiniciar estados antes de la nueva solicitud
      setIsLoading(true);
      setError(null);
      setPokemonData(null);

      try {
        const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`;
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`Pokémon no encontrado: ${pokemonName}`);
        }

        const data = await response.json();
        setPokemonData(data); // 3. Almacenar los datos
      } catch (err) {
        setError(err.message); // 4. Almacenar el error
      } finally {
        setIsLoading(false); // 5. Finalizar la carga
      }
    };

    fetchPokemon();
    
    // Dependencia: se ejecuta de nuevo si 'pokemonName' cambia
  }, [pokemonName]);

  // 6. Lógica de renderizado
  if (isLoading) {
    return <div>Cargando Pokémon... ⏳</div>;
  }

  if (error) {
    return <div>Error: {error} 😟</div>;
  }

  // Asegúrate de que los datos existen antes de intentar usarlos
  if (!pokemonData) {
      return <div>No hay datos de Pokémon disponibles.</div>;
  }

  // Renderizado final
  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px', textAlign: 'center' }}>
      <h2>¡Pokémon encontrado: {pokemonData.name.toUpperCase()}! 🌟</h2>
      <p>ID: {pokemonData.id}</p>
      {/* Sprite frontal del Pokémon */}
      <img
        src={pokemonData.sprites.front_default}
        alt={pokemonData.name}
        style={{ width: '150px', height: '150px' }}
      />
      
      <h3>Tipos:</h3>
      <ul>
        {pokemonData.types.map((typeInfo) => (
          <li key={typeInfo.type.name}>{typeInfo.type.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default PokemonFetcher;