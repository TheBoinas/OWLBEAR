import { useEffect, useState } from "react";
import OBR from "@owlbear-rodeo/sdk";
import { getCharacterFromToken, type FichasOpCharacter } from "./fichasOpMetadata";

export function useOwlbearSync() {
  const [selectedTokenId, setSelectedTokenId] = useState<string | null>(null);
  const [tokenName, setTokenName] = useState<string>("");
  const [character, setCharacter] = useState<FichasOpCharacter | null>(null);

  useEffect(() => {
    OBR.onReady(async () => {
      await OBR.contextMenu.create({
        id: "com.fichasop.open-sheet",
        icons: [
          {
            icon: "https://theboinas.github.io/OWLBEAR/icon.svg",
            label: "Ficha FichasOP",
            filter: {
              every: [{ key: "layer", value: "CHARACTER" }],
            },
          },
        ],
        async onClick(context) {
          if (context.items.length > 0) {
            const token = context.items[0];
            setSelectedTokenId(token.id);
            setTokenName(token.name);
            setCharacter(getCharacterFromToken(token));
            await OBR.action.open();
          }
        },
      });

      // Atualiza ao selecionar outro token
      OBR.player.onChange(async (player) => {
        if (!player.selection || player.selection.length === 0) {
          setSelectedTokenId(null);
          setCharacter(null);
          return;
        }
        const items = await OBR.scene.items.getItems([player.selection[0]]);
        if (items.length > 0) {
          setSelectedTokenId(items[0].id);
          setTokenName(items[0].name);
          setCharacter(getCharacterFromToken(items[0]));
        }
      });

      // Mantém PV/PE/SAN sincronizados em tempo real quando editados
      OBR.scene.items.onChange((items) => {
        setSelectedTokenId((currentId) => {
          if (!currentId) return null;
          const updated = items.find((i) => i.id === currentId);
          if (updated) {
            setCharacter(getCharacterFromToken(updated));
          }
          return currentId;
        });
      });
    });
  }, []);

  return { selectedTokenId, tokenName, character };
}
