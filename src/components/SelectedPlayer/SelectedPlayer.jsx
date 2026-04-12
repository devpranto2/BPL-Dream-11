import React from "react";
import { MdDelete } from "react-icons/md";
import { IoIosPerson } from "react-icons/io";
import { FaFlag } from "react-icons/fa6";

const SelectedPlayer = ({ selectedPlayer ,setSelectedPlayer,coin ,setCoin }) => {
  
  console.log(selectedPlayer);
  const handleDeleteSelectedPlayer = (player) =>{
    console.log(player,"player")
    console.log(selectedPlayer,"selectedPlayer")

    const filteredPlayers = selectedPlayer.filter((Splayer) => Splayer.name !== player.name);
    setSelectedPlayer(filteredPlayers)
    console.log(filteredPlayers)
    setCoin(coin+player.bplMarketPrice)
  }


  return (
    <div className="flex flex-col gap-5">
      {selectedPlayer.map((player, index) => {
        return (
          <div key={index}
            className="flex items-center justify-between bg-gray-100 rounded-xl p-4 shadow-sm w-full border-2 border-gray-400 ">
                <div className="flex items-center gap-4">
                <img className="w-14 h-14 rounded-lg object-cover bg-gray-300"
                    src={player.imageUrl}
                    alt={player.name}/>
                <div>
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                    <IoIosPerson className="text-xl text-gray-600" />
                    {player.name}
                    </h2>
                    <p className="text-sm text-gray-500">Left-Hand-Bat</p>
                </div>
                </div>

            {/* Delete Button */}
            <button onClick={()=>handleDeleteSelectedPlayer(player)} className="btn text-red-500 hover:text-red-700 transition">
              <MdDelete size={20} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default SelectedPlayer;
