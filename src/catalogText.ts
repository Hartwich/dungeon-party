import type { LocalizedGameTextMap } from "@open-party-lab/game-core";

export const catalogText = {
  "de": {
    "displayName": "Dungeon Party",
    "description": "Besiegt den Dungeon gemeinsam. Sammelt Ruhm, Beute und spielt um den Sieg.",
    "visual": {
      "eyebrow": "Fantasy"
    }
  },
  "en": {
    "displayName": "Dungeon Party",
    "description": "Conquer the dungeon together. Earn fame, gather loot and compete for victory.",
    "visual": {
      "eyebrow": "Fantasy"
    },
    "playerSetup": {
      "title": "Choose your class",
      "description": "Choose a hero and their special ability.",
      "options": {
        "warrior": {
          "name": "Warrior",
          "title": "Guard the line",
          "description": "Full combat power and 1 less damage if the party fails."
        },
        "mage": {
          "name": "Mage",
          "title": "Arcane burst",
          "description": "+4 power compared to Fight; rolling a 1 costs you 2 health."
        },
        "rogue": {
          "name": "Rogue",
          "title": "Sleight of hand",
          "description": "On success, steal up to 3 gold from the richest hero and gain 1 fame when you steal."
        },
        "cleric": {
          "name": "Cleric",
          "title": "Healing prayer",
          "description": "Heal the most wounded hero by 2 health before dungeon damage."
        },
        "bard": {
          "name": "Bard",
          "title": "Battle song",
          "description": "Give the party +2 additional combat power."
        },
        "tinkerer": {
          "name": "Tinkerer",
          "title": "Field contraption",
          "description": "Rolling 4–6 gives your contraption +3 additional combat power."
        }
      }
    }
  },
  "es": {
    "displayName": "Fiesta en la mazmorra",
    "description": "Conquistad juntos la mazmorra. Ganad fama, reunid botín y competid por la victoria.",
    "visual": { "eyebrow": "Fantasía" },
    "playerSetup": {
      "title": "Elige tu clase", "description": "Elige un héroe y su habilidad especial.",
      "options": {
        "warrior": { "name": "Guerrero", "title": "Proteger la línea", "description": "Aporta toda su fuerza y recibe 1 punto menos de daño si el grupo fracasa." },
        "mage": { "name": "Maga", "title": "Estallido arcano", "description": "+4 de fuerza frente a Luchar; sacar un 1 te cuesta 2 de salud." },
        "rogue": { "name": "Pícaro", "title": "Juego de manos", "description": "Si vence el grupo, roba hasta 3 monedas al héroe más rico y gana 1 de fama si roba." },
        "cleric": { "name": "Clériga", "title": "Plegaria sanadora", "description": "Antes del daño de la mazmorra, cura 2 de salud al héroe más herido." },
        "bard": { "name": "Bardo", "title": "Canto de batalla", "description": "Aporta al grupo +2 de fuerza de combate adicional." },
        "tinkerer": { "name": "Inventora", "title": "Artilugio improvisado", "description": "Con un resultado de 4–6, el artilugio aporta +3 de fuerza de combate adicional." }
      }
    }
  },
  "fr": {
    "displayName": "Fête au donjon",
    "description": "Conquérez le donjon ensemble. Gagnez de la renommée, récupérez du butin et disputez la victoire.",
    "visual": { "eyebrow": "Fantasy" },
    "playerSetup": {
      "title": "Choisissez votre classe", "description": "Choisissez un héros et sa capacité spéciale.",
      "options": {
        "warrior": { "name": "Guerrier", "title": "Tenir la ligne", "description": "Toute sa puissance de combat ; subit 1 dégât de moins si le groupe échoue." },
        "mage": { "name": "Mage", "title": "Explosion arcanique", "description": "+4 de puissance par rapport à Combattre ; un résultat de 1 coûte 2 points de vie." },
        "rogue": { "name": "Voleur", "title": "Passe-passe", "description": "En cas de victoire, vole jusqu’à 3 pièces au héros le plus riche et gagne 1 renommée en cas de vol." },
        "cleric": { "name": "Clerc", "title": "Prière de guérison", "description": "Soigne de 2 points de vie le héros le plus blessé avant les dégâts du donjon." },
        "bard": { "name": "Barde", "title": "Chant de bataille", "description": "Accorde au groupe +2 de puissance de combat supplémentaire." },
        "tinkerer": { "name": "Bricoleur", "title": "Engin improvisé", "description": "Sur un résultat de 4 à 6, l’engin apporte +3 de puissance de combat supplémentaire." }
      }
    }
  },
  "pt-BR": {
    "displayName": "Festa na masmorra",
    "description": "Conquistem a masmorra juntos. Ganhem fama, juntem tesouros e disputem a vitória.",
    "visual": { "eyebrow": "Fantasia" },
    "playerSetup": {
      "title": "Escolha sua classe", "description": "Escolha um herói e sua habilidade especial.",
      "options": {
        "warrior": { "name": "Guerreiro", "title": "Segurar a linha", "description": "Usa toda a força de combate e sofre 1 de dano a menos se o grupo falhar." },
        "mage": { "name": "Mago", "title": "Explosão arcana", "description": "+4 de força em comparação a Lutar; tirar 1 custa 2 pontos de vida." },
        "rogue": { "name": "Ladino", "title": "Mão leve", "description": "Se vencer, rouba até 3 moedas do herói mais rico e ganha 1 de fama ao roubar." },
        "cleric": { "name": "Clérigo", "title": "Prece de cura", "description": "Cura 2 de vida do herói mais ferido antes do dano da masmorra." },
        "bard": { "name": "Bardo", "title": "Canção de batalha", "description": "Concede ao grupo mais +2 de força de combate." },
        "tinkerer": { "name": "Inventor", "title": "Engenhoca improvisada", "description": "Com resultado de 4 a 6, a engenhoca concede mais +3 de força de combate." }
      }
    }
  }
} satisfies LocalizedGameTextMap;
