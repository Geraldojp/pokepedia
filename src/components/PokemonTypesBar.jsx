import React from "react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../utils/api-fetch.js";
import {getTypeIconSrc} from "../utils/pokemon-helper.js";


const PokemonTypesBar = ({ toggleType}) =>{
    const { data: types, isLoading, isError } = useQuery({
        queryKey: ['types'],
        queryFn: async () => {
            const { results } = await apiFetch('/type');
            return results.filter(({ name }) => name !== 'unknown' && name !== 'shadow' && name !== 'stellar' );
        }
    });
    if (isLoading) {
        return <div className="types-bar">Loading types...</div>;
    }

    if (isError) {
        return <div className="types-bar">Failed to load types.</div>;
    }
    return(
        <nav className={'pokemon-types-bar'}>
            {
                types.map(({name}) =>{
                    const typeIconSrc = getTypeIconSrc(name);
                    return (
                        <a
                            key={name}
                            className={name}
                            onClick={() => toggleType(name)}
                        >
                            <img src={typeIconSrc} alt={name} />
                        </a>
                    )
                })
            }
        </nav>
    )
}

export default PokemonTypesBar