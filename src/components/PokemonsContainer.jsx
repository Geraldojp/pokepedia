import React from "react";
import {useQuery} from "@tanstack/react-query";
import {apiFetch} from "../utils/api-fetch.js";
import {formatPokemonData} from "../utils/pokemon-helper.js";
import PokemonCard from "./PokemonCard.jsx";

const PokemonsContainer = ({ type }) =>{
    const { data: pokemons } = useQuery(
        {
            queryKey:['pokemons', type],
            queryFn: async () => {
                const { pokemon: pokemonList} = await apiFetch(`/type/${type}`);
                const pokemons = await Promise.all(
                    pokemonList.map(async ({ pokemon }) => {
                        const res = await fetch(pokemon.url);
                        const data = await res.json();

                        return formatPokemonData(data);
                    })
                );

                return pokemons;
            }
        }
    )
    return (
        <div className='pokemons-container'>
            { pokemons.map((pokemon) => <PokemonCard key={ pokemon.id } pokemon={ pokemon } />) }
        </div>
    );
}
export default PokemonsContainer;