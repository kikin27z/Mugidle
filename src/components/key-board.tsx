import React from 'react';

const KeyBoard = () => {
  const keyboardLayout = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L","ENTER"],
    [ "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"]
  ];

  const isSpecialKey = (item: string) => {
    if (item === 'ENTER') return (<i className="fa-solid fa-right-to-bracket"></i>);
    if (item === 'BACKSPACE') return (<i className="fa-solid fa-delete-left"></i>);
    return item;
  };

  return (
    <section>
      {keyboardLayout.map((row, rowIndex) => (
        <ul key={rowIndex} className='keyboard-row'>
          {row.map((item) => {
            const isWide = item === 'ENTER' || item === 'BACKSPACE';
            
            return (
              <li 
                key={item} 
                className={isWide ? 'key-button wide' : 'key-button'}
              >
                {isSpecialKey(item)}
              </li>
            );
          })}
        </ul>
      ))}
    </section>
  );
}

export default KeyBoard;