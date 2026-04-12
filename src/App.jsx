import { Suspense, useState } from 'react';
import './App.css'
import Banner from './components/Banner/Banner'
import Navbar from './components/Navbar/Navbar'
import Players from './components/Players/Players';
  import { ToastContainer, toast } from 'react-toastify';
  
const playerData = async () => {
  const res = await fetch("/data.json");
  return res.json();
}


function App() {


  const playerPromise = playerData();
  const [coin,setCoin]= useState(500000);

  return (
    < >
     <Navbar coin={coin}></Navbar>
     <Banner ></Banner>
     <Suspense fallback={<span className=" flex justify-center items-center mx-auto h-screen loading  loading-bars loading-xl"></span>}>
      <Players coin={coin} setCoin={setCoin} playerPromise={playerPromise}></Players>
     </Suspense>

     <ToastContainer />
    </>
  )
}

export default App
