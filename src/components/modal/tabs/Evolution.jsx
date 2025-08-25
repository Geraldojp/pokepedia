import React from 'react';
import { usePokemonModal } from '../../../context/PokemonModalProvider';
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../../../utils/api-fetch";
import { normalizeEvolutionChain } from "../../../utils/pokemon-helper";

const Evolution = () => {
    const { currentPokemon } = usePokemonModal();
    const { data: chain = [] } = useQuery({
        queryKey: ['chain', currentPokemon.id],
        queryFn: async () => {
            try {
                const { evolution_chain } = await apiFetch(`/pokemon-species/${currentPokemon.id}/`);

                const res = await fetch(evolution_chain.url);
                const { chain } = await res.json();

                return normalizeEvolutionChain(chain);
            } catch (error) {
                if(error.status === 404) {
                    return [];
                }
                throw error;
            }
        },
    });

    return (
        <>
            {
                ! chain.length ?
                    <strong className='error-msg'>This Pokémon doesn't Evolve</strong>
                    :
                    chain.map((evolution) => {
                        const { current, next } = evolution;

                        return (
                            <div className='evolution-container' key={ next.name }>
                                <div>
                                    <div className='poke-img'>
                                        <div className='pokeball-bg'></div>

                                        <img src={ current.image } alt='pokemon-image' />
                                    </div>

                                    <span>{ current.name }</span>
                                </div>

                                <span className='arrow'></span>

                                <div>
                                    <div className='poke-img'>
                                        <div className='pokeball-bg'></div>

                                        <img src={ next.image } alt='pokemon-image' />
                                    </div>

                                    <span>{ next.name }</span>
                                </div>
                            </div>
                        );
                    })
            }
        </>
    );
};

export default Evolution;