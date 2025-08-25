import React from 'react';
import { usePokemonModal } from '../../../context/PokemonModalProvider';

const Moves = () => {
    const { currentPokemon } = usePokemonModal();

    if (!currentPokemon?.moves?.length) {
        return <div className="no-moves">No moves available for this Pokémon</div>;
    }

    return (
        <div className="moves-container">
            <h3>Moves</h3>
            <div className="moves-grid">
                {currentPokemon.moves.map((move, index) => (
                    <div key={`${move.move.name}-${index}`} className="move-item">
                        {move.move.name.replace(/-/g, ' ')}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Moves;
