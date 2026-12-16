import { useState } from "react";
import { useOwlbearSync } from "./useOwlbearSync";
import {
  saveCharacterToToken,
  removeCharacterFromToken,
  type FichasOpCharacter,
} from "./fichasOpMetadata";
import { parseFichasOpJson } from "./fichasOpParser";

export function App() {
  const { selectedTokenId, tokenName, character } = useOwlbearSync();
  const [jsonInput, setJsonInput] = useState("");
  const [error, setError] = useState("");

  async function handleImportJson() {
    if (!selectedTokenId) return;
    try {
      setError("");
      const parsed = parseFichasOpJson(jsonInput);
      await saveCharacterToToken(selectedTokenId, parsed);
      setJsonInput("");
    } catch {
      setError("JSON inválido. Copie o conteúdo exportado do FichasOP.");
    }
  }

  async function handleCreateQuickSheet() {
    if (!selectedTokenId) return;
    const quick: FichasOpCharacter = {
      nome: tokenName || "Novo Agente",
      classe: "Combatente",
      origem: "Agente",
      nex: 5,
      pv: { atual: 20, max: 20 },
      pe: { atual: 5, max: 5 },
      san: { atual: 12, max: 12 },
      atributos: { agi: 1, for: 2, int: 1, pre: 1, vig: 2 },
    };
    await saveCharacterToToken(selectedTokenId, quick);
  }

  async function updateStat(stat: "pv" | "pe" | "san", delta: number) {
    if (!selectedTokenId || !character) return;
    const updated: FichasOpCharacter = {
      ...character,
      [stat]: {
        ...character[stat],
        atual: Math.max(0, character[stat].atual + delta),
      },
    };
    await saveCharacterToToken(selectedTokenId, updated);
  }

  return (
    <div style={{ padding: 16, fontFamily: "system-ui, sans-serif", color: "#f4f4f5", background: "#121215", minHeight: "100vh", boxSizing: "border-box" }}>
      <h2 style={{ margin: "0 0 12px 0", fontSize: 18, borderBottom: "1px solid #27272a", paddingBottom: 8 }}>
        FichasOP Sync
      </h2>

      {!selectedTokenId && (
        <p style={{ color: "#a1a1aa", fontSize: 14 }}>
          Clique em um token de personagem no mapa para abrir ou vincular a ficha.
        </p>
      )}

      {selectedTokenId && !character && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <p style={{ margin: 0, fontSize: 14, color: "#d4d4d8" }}>
            Token: <strong>{tokenName || "Sem nome"}</strong>
          </p>

          <textarea
            rows={6}
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder="Cole aqui o JSON exportado do FichasOP..."
            style={{ width: "100%", background: "#1e1e24", color: "#fff", border: "1px solid #3f3f46", borderRadius: 8, padding: 8, fontSize: 12, boxSizing: "border-box" }}
          />

          {error && <span style={{ color: "#f87171", fontSize: 12 }}>{error}</span>}

          <button onClick={handleImportJson} style={{ padding: 10, background: "#7c3aed", color: "#fff", border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer" }}>
            Importar JSON do FichasOP
          </button>

          <button onClick={handleCreateQuickSheet} style={{ padding: 10, background: "#27272a", color: "#e4e4e7", border: "1px solid #3f3f46", borderRadius: 8, cursor: "pointer" }}>
            Criar Ficha Rápida em Branco
          </button>
        </div>
      )}

      {selectedTokenId && character && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ background: "#1e1e24", padding: 12, borderRadius: 10, border: "1px solid #27272a" }}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{character.nome}</div>
            <div style={{ fontSize: 12, color: "#a1a1aa", marginTop: 2 }}>
              {character.classe} • {character.origem} • NEX {character.nex}%
            </div>
          </div>

          {/* Barras de PV, PE e SAN */}
          {(
            [
              { key: "pv", label: "PV (Vida)", color: "#ef4444" },
              { key: "pe", label: "PE (Esforço)", color: "#eab308" },
              { key: "san", label: "SAN (Sanidade)", color: "#3b82f6" },
            ] as const
          ).map(({ key, label, color }) => {
            const stat = character[key];
            const pct = Math.min(100, Math.max(0, (stat.atual / (stat.max || 1)) * 100));

            return (
              <div key={key} style={{ background: "#1e1e24", padding: 10, borderRadius: 10, border: "1px solid #27272a" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                  <span>{label}</span>
                  <span>{stat.atual} / {stat.max}</span>
                </div>

                <div style={{ width: "100%", height: 8, background: "#27272a", borderRadius: 4, overflow: "hidden", marginBottom: 8 }}>
                  <div style={{ width: `${pct}%`, height: "100%", background: color, transition: "width 0.2s" }} />
                </div>

                <div style={{ display: "flex", gap: 6 }}>
                  {[-5, -1, 1, 5].map((delta) => (
                    <button
                      key={delta}
                      onClick={() => updateStat(key, delta)}
                      style={{ flex: 1, padding: "4px 0", background: "#27272a", color: "#fff", border: "1px solid #3f3f46", borderRadius: 6, cursor: "pointer", fontSize: 12 }}
                    >
                      {delta > 0 ? `+${delta}` : delta}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Atributos */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6 }}>
            {(["agi", "for", "int", "pre", "vig"] as const).map((attr) => (
              <div key={attr} style={{ background: "#1e1e24", padding: 8, borderRadius: 8, textAlign: "center", border: "1px solid #27272a" }}>
                <div style={{ fontSize: 10, color: "#a1a1aa", textTransform: "uppercase" }}>{attr}</div>
                <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>{character.atributos[attr]}</div>
              </div>
            ))}
          </div>

          <button
            onClick={() => removeCharacterFromToken(selectedTokenId)}
            style={{ marginTop: 8, padding: 8, background: "transparent", color: "#f87171", border: "1px solid #7f1d1d", borderRadius: 8, fontSize: 12, cursor: "pointer" }}
          >
            Desvincular Ficha do Token
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
