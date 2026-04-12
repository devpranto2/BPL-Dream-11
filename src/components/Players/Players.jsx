import React, { use, useState } from 'react';
import AvailablePlayers from '../AvailablePlayers/AvailablePlayers';
import SelectedPlayer from '../SelectedPlayer/SelectedPlayer';

const Players = ({playerPromise ,setCoin,coin}) => {
    const playerData = use(playerPromise);
    console.log(playerData);

    const [activeBTN,setActiveBTN] = useState('available');
    // console.log(activeBTN,'actived') 
    const [selectedPlayer,setSelectedPlayer] = useState([]);

    return (
        <div className='container mx-auto'>
            
            
            <div className='flex justify-between my-8'>
               {activeBTN === 'available' ? <h2 className='text-lg font-semibold'>Available Players</h2> : <h2 className='text-lg font-semibold'>Seleted Players {selectedPlayer.length}/{playerData.players.length}</h2>}
                <div className=''>
                <button onClick={()=>setActiveBTN("available")} className={`btn ${activeBTN === "available" ? "bg-[#e6fe29]" : ""}  rounded-r-none rounded-xl`}>Available</button>
                <button onClick={()=>setActiveBTN("selected")}  className={`btn ${activeBTN === "selected" ? "bg-[#e6fe29]" : ""}  rounded-l-none rounded-xl`}>Selected({selectedPlayer.length})</button>
                </div>
            </div>


            {activeBTN === "available" ?<AvailablePlayers 
            coin={coin}
             setCoin={setCoin} 
             playerData={playerData}
             setSelectedPlayer={setSelectedPlayer}
             selectedPlayer={selectedPlayer}
             
             ></AvailablePlayers> :
             <SelectedPlayer 
             selectedPlayer={selectedPlayer}      
             coin={coin}
             setCoin={setCoin} 
             setSelectedPlayer={setSelectedPlayer}></SelectedPlayer>}
        </div>
    );
};

export default Players;