import React from "react";
import { IoIosPerson } from "react-icons/io";
import { FaFlag } from "react-icons/fa6";
import Crad from "../Card/Crad";

const AvailablePlayers = ({ playerData ,setCoin,coin,setSelectedPlayer,selectedPlayer}) => {
  const playersdata = playerData.players;
  // console.log(playersdata);
  return <Crad setSelectedPlayer={setSelectedPlayer} selectedPlayer={selectedPlayer} coin={coin} setCoin={setCoin} playersdata={playersdata}></Crad>
};

export default AvailablePlayers;
