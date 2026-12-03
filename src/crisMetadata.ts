import OBR, { type Item } from "@owlbear-rodeo/sdk";

const METADATA_KEY = "com.cris.integration/character";

export interface LinkedCrisCharacter {
  crisId: string;
  name: string;
  pv: { current: number; max: number };
  pe: { current: number; max: number };
  san: { current: number; max: number };
}

export async function linkCharacterToToken(
  tokenId: string,
  characterData: LinkedCrisCharacter
) {
  await OBR.scene.items.updateItems([tokenId], (items: Item[]) => {
    for (const item of items) {
      item.metadata[METADATA_KEY] = characterData;
    }
  });
}

export function getCharacterFromToken(item: Item): LinkedCrisCharacter | null {
  return (item.metadata[METADATA_KEY] as LinkedCrisCharacter) ?? null;
}
