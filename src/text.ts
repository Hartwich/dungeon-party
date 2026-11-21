import type { SupportedLanguage } from "@open-party-lab/game-core";

const copy: Record<string, Partial<Record<"es" | "fr" | "pt-BR", string>>> = {
  "Choose the next route together": { es: "Elijan juntos la próxima ruta.", fr: "Choisissez ensemble le prochain chemin.", "pt-BR": "Escolham juntos o próximo caminho." },
  "Actions revealed. You may now play response cards.": { es: "Acciones reveladas. Ahora pueden jugar cartas de respuesta.", fr: "Actions révélées. Vous pouvez jouer vos cartes de réaction.", "pt-BR": "Ações reveladas. Agora vocês podem jogar cartas de resposta." },
  "Your battle song gives the party +2 combat power.": { es: "Tu canto de batalla aporta +2 de fuerza al grupo.", fr: "Votre chant de bataille accorde +2 de puissance au groupe.", "pt-BR": "Sua canção de batalha concede +2 de força ao grupo." },
  "Your heroic song adds +4 party power.": { es: "Tu canto heroico suma +4 de fuerza al grupo.", fr: "Votre chant héroïque ajoute +4 de puissance au groupe.", "pt-BR": "Seu canto heroico soma +4 de força ao grupo." },
  "You have sent reinforcements to the enemy.": { es: "Has enviado refuerzos al enemigo.", fr: "Vous avez envoyé des renforts à l’ennemi.", "pt-BR": "Você enviou reforços ao inimigo." },
  "The dragon stops the party.": { es: "El dragón detiene al grupo.", fr: "Le dragon arrête le groupe.", "pt-BR": "O dragão detém o grupo." },
  "The phase starts again.": { es: "La fase vuelve a empezar.", fr: "La phase recommence.", "pt-BR": "A fase recomeça." },
  "Success!": { es: "¡Éxito!", fr: "Réussite !", "pt-BR": "Sucesso!" },
  "The dungeon will remember this.": { es: "La mazmorra no olvidará esto.", fr: "Le donjon n’oubliera pas ça.", "pt-BR": "A masmorra vai se lembrar disso." },
  "Nobody had any gold for you to steal.": { es: "Nadie tenía oro que pudieras robar.", fr: "Personne n’avait d’or à voler.", "pt-BR": "Ninguém tinha ouro para você roubar." },
  "Your protection absorbs 1 damage. ": { es: "Tu protección absorbe 1 de daño. ", fr: "Votre protection absorbe 1 dégât. ", "pt-BR": "Sua proteção absorve 1 de dano. " },
  "You were targeted by an action card.": { es: "Fuiste el objetivo de una carta de acción.", fr: "Vous avez été visé par une carte d’action.", "pt-BR": "Você foi alvo de uma carta de ação." },
  "The dragon is defeated!": { es: "¡El dragón ha sido derrotado!", fr: "Le dragon est vaincu !", "pt-BR": "O dragão foi derrotado!" },
  "The dragon holds firm. The party must retreat.": { es: "El dragón resiste. El grupo debe retirarse.", fr: "Le dragon résiste. Le groupe doit battre en retraite.", "pt-BR": "O dragão resiste. O grupo precisa recuar." },
  "The dungeon awaits.": { es: "La mazmorra espera.", fr: "Le donjon vous attend.", "pt-BR": "A masmorra aguarda." },
  "Choose your actions.": { es: "Elige tus acciones.", fr: "Choisissez vos actions.", "pt-BR": "Escolha suas ações." },
  "Dungeon fame": { es: "Fama de la mazmorra", fr: "Renommée du donjon", "pt-BR": "Fama da masmorra" }
};

export function dungeonCopy(language: string, de: string, en: string): string {
  if (language === "de") return de;
  if (language === "en") return en;
  return copy[en]?.[language as "es" | "fr" | "pt-BR"] ?? en;
}

const bossPhases: Record<SupportedLanguage, string[]> = {
  de: ["Der Vertrag", "Das Drachenfeuer", "Die letzte Klausel"],
  en: ["The Contract", "Dragonfire", "The Final Clause"],
  es: ["El contrato", "Fuego de dragón", "La cláusula final"],
  fr: ["Le contrat", "Feu de dragon", "La dernière clause"],
  "pt-BR": ["O contrato", "Fogo de dragão", "A cláusula final"]
};

export function bossPhaseName(language: string, index: number): string {
  const locale: SupportedLanguage = language === "de" || language === "en" || language === "es" || language === "fr" || language === "pt-BR" ? language : "en";
  return bossPhases[locale][index] ?? "";
}
