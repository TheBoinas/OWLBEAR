import { useEffect, useState } from "react";
import { useOwlbearSync } from "./useOwlbearSync";
import { linkCharacterToToken, type LinkedCrisCharacter } from "./crisMetadata";
import { fetchMyCrisCharacters } from "./crisService";

export function App() {
  const { selectedTokenId, linkedCharacter } = useOwlbearSync();
  const [characters, setCharacters] = useState<LinkedCrisCharacter[]>([]);

  useEffect(() => {
    fetchMyCrisCharacters().then(setCharacters);
  }, []);

  async function handleLink(char: LinkedCrisCharacter) {
    if (!selectedTokenId) return;
    await linkCharacterToToken(selectedTokenId, char);
  }

  return (
    <div style={{ padding: 16, fontFamily: "sans-serif", color: "#fff", background: "#1e1e24", minHeight: "100vh" }}>
      <h2>C.R.I.S. Sync</h2>

      {!selectedTokenId && <p>Selecione um token no mapa para ver ou vincular uma ficha.</p>}

      {selectedTokenId && linkedCharacter && (
        <div>
          <h3>{linkedCharacter.name}</h3>
          <p>PV: {linkedCharacter.pv.current} / {linkedCharacter.pv.max}</p>
          <p>PE: {linkedCharacter.pe.current} / {linkedCharacter.pe.max}</p>
          <p>SAN: {linkedCharacter.san.current} / {linkedCharacter.san.max}</p>
        </div>
      )}

      {selectedTokenId && !linkedCharacter && (
        <div>
          <p>Token sem ficha vinculada. Escolha um personagem:</p>
          {characters.map((char) => (
            <button key={char.crisId} onClick={() => handleLink(char)} style={{ display: "block", marginTop: 8, padding: 8 }}>
              Vincular {char.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
