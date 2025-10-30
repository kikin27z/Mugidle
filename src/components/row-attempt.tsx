import React from 'react'
import Tile from './tile';

const RowAttempt = () => {
  const tiles = 6;

  return (
    <ul className='gameboard-row'>
      {Array.from({ length: tiles }, (item, index) => (
        <Tile key={index}/>
      ))}
    </ul>
  )
}

export default RowAttempt