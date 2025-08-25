import { Suspense, useState } from 'react'
import './App.css'
import PokemonTypesBar from "./components/PokemonTypesBar.jsx";
import Loader from "./components/Loader.jsx";
import {PokemonModalProvider} from "./context/PokemonModalProvider.jsx";
import PokemonsContainer from "./components/PokemonsContainer.jsx";
import Modal from "./components/modal/Modal.jsx";

function App() {
    const [type, setType] = useState('ice');
  return (
      <Suspense fallback={ <Loader /> }>
          <PokemonModalProvider>
              <div className='wrapper'>
                  <h1 className='logo-pokemon'>Poképedia</h1>

                  <PokemonTypesBar toggleType={ setType } />
                  <PokemonsContainer type={ type } />
              </div>
              <Modal />
          </PokemonModalProvider>
      </Suspense>
  )
}

export default App
