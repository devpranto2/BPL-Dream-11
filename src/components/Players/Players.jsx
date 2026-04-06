import React, { use } from 'react';
import AvailablePlayers from '../AvailablePlayers/AvailablePlayers';

const Players = ({playerPromise}) => {
    const playerData = use(playerPromise);
    console.log(playerData)
    return (
        <div className='container mx-auto'>
            <h1>Available Players : {playerData.players.length}</h1>
            <AvailablePlayers playerData={playerData}></AvailablePlayers>
        </div>
    );
};

export default Players;