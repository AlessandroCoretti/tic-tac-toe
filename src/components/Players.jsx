import { useState } from "react";

export default function Player({ initialName, symbol, isActive, onChangeName }) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);

  function handleEditing() {
    setIsEditing((editing) => !editing);
    if (isEditing) {
      onChangeName(symbol, playerName);
    }

    {
      /*
      setIsEditing(!isEditing); => true
      setIsEditing(!isEditing); => true

      - è come dire che se isEditing è true
        allora lo mettiamo in false e viceversa
        usando una operazione ternaria 
    
      - questo modo è meno efficace di quello mostrato sopra 
        il motivo è che React programma gli update.
        Utilizzando:
        setIsEditing(!isEditing);
        non si fa altro che dire a React di fare la stessa identica cosa
        ma in momenti diversi anche se solo di millisecondi.
    
      - setIsEditing((editing) => !editing) invece,
        cambia il valore come vogliamo, salvando e ricordando 
        l'ultimo valore aggiornato. 
        
         setIsEditing((editing"false ora") => !editing"true");
         setIsEditing((editing"true ora") => !editing"false")

     */
    }
  }

  {
    /* 
     
    let playerEdit =  <span className="player-name">{name}</span>;
    let btnCaption = "Edit"

    if(isEditing){
     playerEdit = <input type="text" required />
     btnCaption = "Save"
    }

  */
  }

  function handleChange(event) {
    setPlayerName(event.target.value);
  }

  return (
    <li className={isActive ? "active" : null}>
      <span className="player">
        {isEditing ? <input type="text" required value={playerName} onChange={handleChange} /> : <span className="player-name">{playerName}</span>}
        {
          // {playerEdit}
        }
        <span className="player-symbol">{symbol}</span>
      </span>

      <button onClick={handleEditing}>
        {isEditing ? "Save" : "Edit"}
        {
          // btnCaption
        }
      </button>
    </li>
  );
}
