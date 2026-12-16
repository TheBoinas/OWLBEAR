import OBR, { type Item } from "@owlbear-rodeo/sdk";

export const METADATA_KEY = "com.fichasop.integration/character";

export interface FichasOpCharacter {
  nome: string;
  classe: string;
  origem: string;
  nex: number;
  pv: { atual: number; max: number };
  pe: { atual: number; max: number };
  san: { atual: number; max: number };
  atributos: {
    agi: number;
    for: number;
    int: number;
    pre: number;
    vig: number;
  };
}

export async function saveCharacterToToken(
  tokenId: string,
  character: FichasOpCharacter
) {
  await OBR.scene.items.updateItems([tokenId], (items: Item[]) => {
    for (const item of items) {
      item.metadata[METADATA_KEY] = character;
    }
  });
}

export function getCharacterFromToken(item: Item): FichasOpCharacter | null {
  return (item.metadata[METADATA_KEY] as FichasOpCharacter) ?? null;
}

export async function removeCharacterFromToken(tokenId: string) {
  await OBR.scene.items.updateItems([tokenId], (items: Item[]) => {
    for (const item of items) {
      delete item.metadata[METADATA_KEY];
    }
  });
}
