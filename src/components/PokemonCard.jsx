import React from "react";
import {getTypeIconSrc} from "../utils/pokemon-helper.js";
import {usePokemonModal} from "../context/PokemonModalProvider.jsx";

const PokemonCard = ({ pokemon, pokemon: {paddedId, name, types, imgSrc, moves} }) => {
    const { openModal } = usePokemonModal()

    const handleClick = () => {
        openModal({
            ...pokemon,
            moves: pokemon.moves || []
        });
    };

    return (
        <div
            onClick={handleClick}
            className={ `pokemon-card ${ types[0].name }` }
        >
            <div>
                <span className={'id-number'}>{'#' + paddedId}</span>
                <span className={'pokemon-name'}>{name}</span>
                <div className={'types'}>
                    {
                        types.map(({name}) =>{
                            const typeIconSrc = getTypeIconSrc(name);
                            return (
                                <div key={name} className={ name }>
                                    <img src={typeIconSrc} alt={name} />
                                    <span className={'type-name'}>{name}</span>
                                </div>
                            )
                        })
                    }

                </div>
            </div>
            <div className={'pokeball-bg'}></div>
            <img className={'pokemon-image'} src={imgSrc} alt={name}/>
        </div>

    )
}
export default PokemonCard;