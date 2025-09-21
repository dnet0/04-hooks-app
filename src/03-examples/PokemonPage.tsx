import { useCounter } from "../hook/useCounter";
import { usePokemon } from "../hook/usePokemon";

export const PokemonPage = () => {
    const {counter, handleIncrease, handleDecrease} = useCounter();
    const { isLoading, pokemon, idFormatted } = usePokemon({id: counter});
    if(isLoading){
        return (
    <div className="bg-gradient flex flex-col items-center">
      <h1 className="text-2xl font-thin text-white">Pokémon</h1>
      <h3 className="text-xl font-thin text-white">Cargando...</h3>
      </div>
        )
    }

    if(!pokemon){
        return (
    <div className="bg-gradient flex flex-col items-center">
      <h1 className="text-2xl font-thin text-white">Pokémon</h1>
      <h3 className="text-xl font-thin text-white">No encontrado</h3>
      </div>
        )
    }
  return (
    <div className="bg-gradient flex flex-col items-center">
      <h1 className="text-2xl font-thin text-white">Pokémon</h1>
      <h3 className="text-xl font-bold text-white">#{idFormatted} {pokemon.nombre}</h3>
      <img
        src={pokemon.imageUrl}
        alt={pokemon.nombre}
      />

      <div className="flex gap-2">
        
        <button
        onClick={handleDecrease} 
        className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer">
          Anterior
        </button>
        
        <button
        onClick={handleIncrease} 
        className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer">
          Siguiente
        </button>
       
      </div>
    </div>
  );
};