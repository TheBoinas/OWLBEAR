import type { LinkedCrisCharacter } from "./crisMetadata";

// Substitua esta função pela sua lógica real de login/fetch no C.R.I.S.
export async function fetchMyCrisCharacters(): Promise<LinkedCrisCharacter[]> {
  return [
    {
      crisId: "agente-001",
      name: "Arthur Cervero",
      pv: { current: 45, max: 50 },
      pe: { current: 20, max: 25 },
      san: { current: 38, max: 45 },
    },
  ];
}
    