import React, { useState } from 'react';
import { IoIosPerson } from "react-icons/io";
import { FaFlag } from "react-icons/fa6";
import { toast } from 'react-toastify';


    // const player= playerData.players;
  

    const Crad=({playersdata,setCoin,coin,setSelectedPlayer,selectedPlayer}) => {
     const players = playersdata;

     return(
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {players.map((player) => {
        const { 
          id, imageUrl, name, country, role, matches, runs, 
          battingStyle, bowlingStyle, highestScore, centuries, bplMarketPrice 
        } = player;
        
        // Each player gets their own state
        const [isSelected, setIsSelected] = useState(false);
        
        const handleChosePlayer = () =>{
          
           
          let newCoin=coin-bplMarketPrice;
          if(newCoin>=0){
            setCoin(coin-bplMarketPrice)
          }else{
            toast.error("Not Enough Coin");
            return;
          }

          toast.success(`${name} is selected`);
          setIsSelected(true);

          setSelectedPlayer([...selectedPlayer,player])
        }


        return (
          <div key={id} className="card bg-base-100 w-96 shadow-sm">
            <figure>
              <img className="w-96 h-64 object-cover" src={imageUrl} alt={name} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">
                <IoIosPerson className="text-2xl" /> {name}
              </h2>
              <div className="flex justify-between">
                <h3 className="flex gap-2 font-semibold">
                  <FaFlag className="text-2xl" /> {country}
                </h3>
                <h3 className="p-2 font-bold bg-slate-400 border-2 rounded-2xl">{role}</h3>
              </div>
              <div className="flex justify-between text-lg font-semibold">
                <p>Total Run: {runs}</p>
                <p>Total Matches: {matches}</p>
              </div>
              <div className="divider"></div>
              <div className="flex justify-between font-semibold">
                <p>Bat: {battingStyle}</p>
                <p>Bowl: {bowlingStyle}</p>
              </div>
              <div className="flex justify-around font-semibold">
                <p>ODI highest score: {highestScore}</p>
                <p>ODI century: {centuries}</p>
              </div>
              <div className="divider"></div>
              <div className="flex justify-between">
                <p className="font-semibold text-lg">Price: {bplMarketPrice}</p>
                <button 
                 disabled={isSelected}
                 onClick={handleChosePlayer}
                 className="btn bg-green-400 text-white">
                  {isSelected ? "Selected" : "Choose player"}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
     )
    }
   


export default Crad;