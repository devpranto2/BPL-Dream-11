import { Suspense } from 'react';
import './App.css'
import Banner from './components/Banner/Banner'
import Navbar from './components/Navbar/Navbar'
import Players from './components/Players/Players';

const playerData = async () => {
  const res = await fetch("/data.json");
  return res.json();
}


function App() {


  const playerPromise = playerData();

  return (
    < >
     <Navbar></Navbar>
     <Banner ></Banner>
     <Suspense fallback={<span className="loading  loading-bars loading-xl"></span>}>
      <Players playerPromise={playerPromise}></Players>
     </Suspense>
    </>
  )
}

export default App
