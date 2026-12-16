import { type FichasOpCharacter } from "./fichasOpMetadata";

export function parseFichasOpJson(rawJson: string): FichasOpCharacter {
  const data = JSON.parse(rawJson);

  // Suporta tanto o formato direto quanto encapsulado em "ficha" ou "dados"
  const f = data.ficha ?? data.dados ?? data;

  return {
    nome: String(f.nome ?? f.name ?? "Agente Sem Nome"),
    classe: String(f.classe ?? f.class ?? "Combatente"),
    origem: String(f.origem ?? f.origin ?? "Desconhecida"),
    nex: Number(f.nex ?? 5),
    pv: {
      atual: Number(f.pva ?? f.pv_atual ?? f.pv?.atual ?? f.pv ?? 20),
      max: Number(f.pv ?? f.pv_max ?? f.pv?.max ?? 20),
    },
    pe: {
      atual: Number(f.pea ?? f.pe_atual ?? f.pe?.atual ?? f.pe ?? 5),
      max: Number(f.pe ?? f.pe_max ?? f.pe?.max ?? 5),
    },
    san: {
      atual: Number(f.sana ?? f.san_atual ?? f.san?.atual ?? f.san ?? 12),
      max: Number(f.san ?? f.san_max ?? f.san?.max ?? 12),
    },
    atributos: {
      agi: Number(f.agilidade ?? f.agi ?? f.atributos?.agi ?? 1),
      for: Number(f.forca ?? f.for ?? f.atributos?.for ?? 1),
      int: Number(f.intelecto ?? f.int ?? f.atributos?.int ?? 1),
      pre: Number(f.presenca ?? f.pre ?? f.atributos?.pre ?? 1),
      vig: Number(f.vigor ?? f.vig ?? f.atributos?.vig ?? 1),
    },
  };
}
