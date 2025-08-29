import React, { useState } from "react";

function Calculer() {
  const [valeur, setValeur] = useState("");

  // Fonction qui ajoute le chiffre ou l'opérateur
  const handleClick = (val) => {
    setValeur(valeur + val);
  };

  // Effacer l'écran
  const handleClear = () => {
    setValeur("");
  };

  // Calculer le résultat
  const handleResult = () => {
    try {
      setValeur(eval(valeur).toString());
    } catch {
      setValeur("Erreur");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-blue-400">
      <div className="bg-white rounded-3xl p-4 w-80">
        <input
          type="text"
          value={valeur}
          placeholder="0"
          className="w-full text-right p-4 text-2xl bg-gray-800 text-white rounded-2xl"
          readOnly
        />

        <div className="grid grid-cols-4 gap-3 mt-4">
          <button onClick={handleClear} className="bg-red-500 text-white p-4 rounded-xl">C</button>
          <button onClick={() => handleClick("/")} className="bg-orange-400 text-white p-4 rounded-xl">/</button>
          <button onClick={() => handleClick("*")} className="bg-orange-400 text-white p-4 rounded-xl">x</button>
          <button onClick={() => handleClick("-")} className="bg-orange-400 text-white p-4 rounded-xl">-</button>

       {[7,8,9,4,5,6,1,2,3].map((num, index) => (
                    <button
                       key={index}
                       onClick={() => handleClick(num)}
                       className="bg-gray-200 text-black p-4 rounded-xl"
                  >
                        {num}
                   </button>
         ))}

          
          <button onClick={() => handleClick("+")} className="bg-orange-400 text-white p-4 rounded-xl">+</button>

          <button onClick={() => handleClick(0)} className="bg-gray-200 text-black p-4 rounded-xl col-span-2">0</button>
          <button onClick={() => handleClick(".")} className="bg-gray-200 text-black p-4 rounded-xl">.</button>
          <button onClick={handleResult} className="bg-blue-500 text-white p-2 rounded-xl row-span-1">=</button>
        </div>
      </div>
    </div>
  );
}

export default Calculer;
