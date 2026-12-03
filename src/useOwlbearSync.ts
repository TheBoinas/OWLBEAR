import { useEffect, useState } from "react";
import OBR from "@owlbear-rodeo/sdk";
import { getCharacterFromToken, type LinkedCrisCharacter } from "./crisMetadata";

export function useOwlbearSync() {
  const [selectedTokenId, setSelectedTokenId] = useState<string | null>(null);
  const [linkedCharacter, setLinkedCharacter] = useState<LinkedCrisCharacter | null>(null);

  useEffect(() => {
    OBR.onReady(async () => {
      // 1. Cria o item no menu de contexto e já define o onClick dele
      await OBR.contextMenu.create({
        id: "com.cris.link-character",
        icons: [
          {
            icon: "/icon.svg",
            label: "Vincular / Ver Ficha C.R.I.S.",
            filter: {
              every: [{ key: "layer", value: "CHARACTER" }],
            },
          },
        ],
        async onClick(context) {
          if (context.items.length > 0) {
            const token = context.items[0];
            setSelectedTokenId(token.id);
            setLinkedCharacter(getCharacterFromToken(token));
            await OBR.action.open();
          }
        },
      });

      // 2. Escuta quando o usuário clica/seleciona tokens no mapa
      OBR.player.onChange(async (player) => {
        if (!player.selection || player.selection.length === 0) {
          setSelectedTokenId(null);
          setLinkedCharacter(null);
          return;
        }

        const items = await OBR.scene.items.getItems([player.selection[0]]);
        if (items.length > 0) {
          setSelectedTokenId(items[0].id);
          setLinkedCharacter(getCharacterFromToken(items[0]));
        }
      });
    });
  }, []);

  return { selectedTokenId, linkedCharacter };
}
