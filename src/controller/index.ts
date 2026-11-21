import type { ControllerLayoutKey, SupportedLanguage } from "@open-party-lab/game-core";
import { classActions, dungeonPartyManifest } from "../manifest.js";
import { campActions } from "../content.js";
import type { DungeonActionId, DungeonPartyControllerState } from "../protocol.js";

interface RenderContext {
  state: {
    preferredLanguage?: SupportedLanguage;
    room?: { language?: SupportedLanguage; players?: Array<{ id: string; name: string }> } | null;
    player?: { id: string } | null;
    game?: { phase?: string; state?: unknown } | null;
  };
  onInput(input: unknown): void;
}

const actionLabels: Record<SupportedLanguage, Record<DungeonActionId, string>> = {
  de: { fight: "Kämpfen", aid: "Helfen", loot: "Beute sichern", ...Object.fromEntries(Object.values(classActions).map((value) => [value.id, value.name.de])) } as Record<DungeonActionId, string>,
  en: { fight: "Fight", aid: "Help", loot: "Grab loot", ...Object.fromEntries(Object.values(classActions).map((value) => [value.id, value.name.en])) } as Record<DungeonActionId, string>,
  es: { fight: "Luchar", aid: "Ayudar", loot: "Asegurar botín", ...Object.fromEntries(Object.values(classActions).map((value) => [value.id, value.name.es])) } as Record<DungeonActionId, string>,
  fr: { fight: "Combattre", aid: "Aider", loot: "Récupérer le butin", ...Object.fromEntries(Object.values(classActions).map((value) => [value.id, value.name.fr])) } as Record<DungeonActionId, string>,
  "pt-BR": { fight: "Lutar", aid: "Ajudar", loot: "Pegar tesouro", ...Object.fromEntries(Object.values(classActions).map((value) => [value.id, value.name["pt-BR"]])) } as Record<DungeonActionId, string>
};

export const controllerGame = {
  id: dungeonPartyManifest.id,
  layoutKey: "dungeon_party" as ControllerLayoutKey,
  buildLayout({ state, onInput }: RenderContext) {
    const locale = state.room?.language ?? state.preferredLanguage ?? "de";
    const en = locale !== "de";
    const copy = en ? "en" : "de";
    const game = (state.game?.state ?? {}) as Partial<DungeonPartyControllerState>;
    const playerId = state.player?.id ?? "";
    const hero = game.heroes?.find((entry) => entry.playerId === playerId);
    const encounter = game.encounters?.[game.encounterIndex ?? -1];
    const resolution = game.lastResolution;
    const stage = game.stage;
    const ownActionSubmitted = Boolean(game.ownActionSubmitted);
    const ownResponseSubmitted = Boolean(game.ownResponseSubmitted);
    const ownVoteSubmitted = Boolean(game.ownVoteSubmitted);
    const ownContinueSubmitted = Boolean(game.ownContinueSubmitted);
    const ownHasPlayableResponse = Boolean(game.ownHasPlayableResponse);
    const camp = stage === "camp" || stage === "camp_reveal";
    const readyPhase = stage === "reveal" || stage === "camp_reveal";
    const playing = state.game?.phase === "playing";
    const mode = !playing || stage === "complete" ? "complete"
      : stage === "camp" ? (game.ownCampSubmitted ? "waiting" : "planning")
        : stage === "camp_reveal" ? (ownContinueSubmitted ? "waiting" : "reveal")
      : stage === "voting" ? (ownVoteSubmitted ? "waiting" : "voting")
        : stage === "planning" ? (ownActionSubmitted ? "waiting" : "planning")
          : stage === "response" ? (ownResponseSubmitted || !ownHasPlayableResponse ? "waiting" : "response")
            : stage === "reveal" ? (ownContinueSubmitted ? "waiting" : "reveal") : "waiting";
    const encounterLabel = encounter?.id === "boss" && encounter.phaseIndex
      ? `${en ? "Boss phase" : "Bossphase"} ${encounter.phaseIndex}/${encounter.phaseCount ?? 3}`
      : `${en ? "Room" : "Raum"} ${(game.encounterIndex ?? 0) + 1}/${game.encounters?.length ?? 8}`;

    const send = (type: string, fields: Record<string, unknown> = {}) => {
      if (playerId) onInput({ type, playerId, sentAt: Date.now(), ...fields });
    };
    const choices = stage === "camp" && !game.ownCampSubmitted
      ? Object.entries(campActions).map(([id, action]) => ({
        id, label: action.name[locale], description: action.description[locale], symbol: action.symbol,
        disabled: (hero?.gold ?? 0) < action.cost,
        onSelect: () => send("dungeon_camp_action", { action: id })
      }))
      : mode === "voting"
      ? (game.routeOptions ?? []).map((route) => ({
        id: route.id,
        label: route.name,
        description: `${route.description} · ${en ? "Target" : "Zielwert"} ${route.difficulty}`,
        onSelect: () => send("dungeon_route_vote", { routeId: route.id })
      }))
      : mode === "planning"
        ? (["fight", "aid", "loot", ...(hero && classActions[hero.classId] ? [classActions[hero.classId].id] : [])] as DungeonActionId[]).map((action) => ({
          id: action,
          symbol: action === "fight" ? "⚔" : action === "aid" ? "✚" : action === "loot" ? "¤" : "✦",
          label: actionLabels[locale][action] ?? action,
          description: action === "fight"
            ? (en ? "Roll a d6, add your class bonus and equipment. Gain 1 fame." : "Wirf einen W6 und addiere Klassenbonus und Ausrüstung. Du erhältst 1 Ruhm.") + (hero?.classId === "mage" ? (en ? " Rolling 1 costs 1 health." : " Eine 1 kostet 1 Leben.") : "")
            : action === "aid"
              ? (en ? "Add steady power; Clerics can heal a wounded hero. Gain 1 fame." : "Bring verlässliche Kraft ein; Kleriker heilen. Du erhältst 1 Ruhm.")
              : action === "loot"
                ? (en ? "Gain 2 gold regardless. On success, gain 2 fame and draw a card; on failure, take extra damage." : "2 Gold sicher. Bei Erfolg gibt es 2 Ruhm und eine Karte; bei Misserfolg erleidest du mehr Schaden.")
        : (classActions[hero?.classId ?? ""]?.description[locale] ?? "") + (en ? " No base Fight/Help fame." : " Kein Kampf-/Hilfe-Grundruhm."),
          onSelect: () => send("dungeon_action", { action })
        }))
        : [];

    const actionName = (action: string | undefined) => actionLabels[locale][(action as DungeonActionId) ?? "fight"] ?? action ?? actionLabels[locale].fight;
    const revealedActions = mode === "response"
      ? (game.heroes ?? []).map((entry) => `${entry.name}: ${actionName(game.revealedActionsByPlayer?.[entry.playerId])}`)
      : [];
    const selectedEncounter = game.encounters?.[game.encounterIndex ?? -1];
    const hand = (game.ownHand ?? []).map((card) => ({
      id: card.id, name: card.name, description: card.description, kind: card.kind, effect: card.effect,
      artKey: card.effect ?? card.kind
    }));
    const pendingCard = game.ownResponseCard ? {
      id: game.ownResponseCard.id,
      name: game.ownResponseCard.name,
      description: game.ownResponseCard.description,
      kind: game.ownResponseCard.kind,
      effect: game.ownResponseCard.effect,
      artKey: game.ownResponseCard.effect ?? game.ownResponseCard.kind,
      targetName: game.ownResponseTargetName
    } : undefined;
    const cardsInResolution = (resolution?.cards ?? []).map((card) =>
      `${card.playerName} ${en ? "played" : "spielt"} „${card.name}“${card.targetName ? ` → ${card.targetName}` : ""} · ${card.description}`
    );
    const rewardCards = resolution?.rewards.map((card) => ({
      playerName: card.playerName,
      source: card.source,
      card: { id: card.cardId, name: card.name, description: card.description, kind: card.kind, effect: card.effect, artKey: card.effect ?? card.kind }
    })) ?? [];
    const resultCopy = resolution ? {
      success: resolution.success,
      partyPower: resolution.partyPower,
      sharedPower: resolution.sharedPower,
      difficultyModifier: resolution.difficultyModifier,
      targetDifficulty: resolution.targetDifficulty,
      cards: cardsInResolution,
      rewards: rewardCards,
      heroes: resolution.heroes.map((entry) => ({
        name: entry.name,
        action: actionName(entry.action),
        roll: entry.roll,
        originalRoll: entry.originalRoll,
        contribution: entry.contribution,
        healthDelta: entry.healthDelta,
        fameDelta: entry.fameDelta,
        goldDelta: entry.goldDelta,
        outcome: en ? undefined : entry.outcome
      }))
    } : undefined;

    const waitingCopy = mode === "waiting"
      ? stage === "camp"
        ? (en ? "Camp choice locked. Everyone prepares together." : "Lageraktion abgegeben. Alle bereiten sich gemeinsam vor.")
      : stage === "voting"
        ? (en ? "Your secret route vote is in. Waiting for everyone to choose." : "Deine geheime Wegwahl ist abgegeben. Warte, bis alle gewählt haben.")
        : stage === "planning"
          ? (en ? "Your action is sealed. The group advances when everyone has chosen." : "Deine Aktion ist geheim abgegeben. Es geht weiter, wenn alle gewählt haben.")
        : stage === "response"
            ? !ownHasPlayableResponse
              ? (en ? "No playable card. Your response was skipped automatically." : "Keine spielbare Karte. Deine Reaktion wurde automatisch übersprungen.")
              : (en ? "Your card response is locked. Waiting for the others." : "Deine Kartenentscheidung ist abgegeben. Warte auf die anderen.")
            : (en ? `You are ready. ${Object.keys(game.continueByPlayerId ?? {}).length}/${game.heroes?.length ?? 0} players are ready to continue.` : `Bereit. ${Object.keys(game.continueByPlayerId ?? {}).length}/${game.heroes?.length ?? 0} sind bereit weiterzugehen.`)
      : "";
    const title = camp ? (stage === "camp_reveal" ? (en ? "Ready for the road" : "Bereit für den Weg") : (en ? "Campfire break" : "Pause am Lagerfeuer"))
      : mode === "voting" ? (en ? "Choose a route" : "Wählt euren Weg")
      : mode === "planning" ? (en ? "Choose your move" : "Wähle deine Aktion")
        : mode === "response" ? (en ? "Play a card" : "Spiele eine Karte")
          : mode === "reveal" || mode === "complete" ? (en ? "The result" : "Das Ergebnis")
            : (en ? "Choice locked" : "Entscheidung abgegeben");
    const helperText = camp
      ? stage === "camp_reveal"
        ? (en ? "Preparations are complete. Read the results, then mark Ready." : "Die Vorbereitungen sind abgeschlossen. Lies die Ergebnisse und melde dich bereit.")
        : (en ? "Choose one preparation. Gold is spent only on your choice. No timer." : "Wähle eine Vorbereitung. Du bezahlst nur deine eigene Aktion. Ohne Zeitlimit.")
      : mode === "voting"
      ? (en ? "Your route vote is secret. Most votes win; a tie picks the easier path." : "Deine Wegwahl bleibt geheim. Die Mehrheit entscheidet, bei Gleichstand der leichtere Weg.")
      : mode === "planning"
        ? (en ? "No timer. Pick one action; everyone reveals together." : "Kein Zeitlimit. Wähle in Ruhe eine Aktion; alle sehen die Züge gleichzeitig.")
        : mode === "response"
          ? (en ? "Actions are revealed. Choose one action card and target, or pass. No timer." : "Die Grundaktionen sind aufgedeckt. Spiele eine Aktionskarte samt Ziel oder passe. Ohne Zeitlimit.")
          : mode === "reveal"
            ? (en ? "The party advances together; the player with most fame wins. Continue when everyone has read the result." : "Die Gruppe kommt gemeinsam weiter; am Ende gewinnt der meiste Ruhm. Weiter geht es, sobald alle das Ergebnis gelesen haben.")
            : mode === "complete"
              ? (en ? "The campaign result is on the shared screen." : "Das Kampagnenergebnis steht auf dem gemeinsamen Bildschirm.")
              : waitingCopy;
    const subtitle = camp ? `${en ? "Before room" : "Vor Raum"} ${(game.encounterIndex ?? 0) + 1} · ${game.campSubmittedCount ?? 0}/${game.heroes?.length ?? 0} ${en ? "prepared" : "vorbereitet"}`
      : mode === "reveal" || mode === "complete"
      ? (resolution?.success ? (en ? "The party passed this room." : "Die Gruppe hat den Raum geschafft.") : (en ? "The party failed this room." : "Die Gruppe ist im Raum gescheitert."))
      : mode === "response" || stage === "response"
        ? `${encounterLabel} · ${en ? "responses" : "Reaktionen"} ${game.responseCount ?? 0}/${game.heroes?.length ?? 0}`
        : mode === "voting" || stage === "voting"
          ? `${encounterLabel} · ${en ? "route votes" : "Wegwahlen"} ${game.routeVoteCount ?? 0}/${game.heroes?.length ?? 0}`
          : `${encounterLabel} · ${selectedEncounter?.name ?? dungeonPartyManifest.displayName}`;

    return {
      kind: "dungeon_party",
      language: locale,
      mode,
      resetKey: `${game.encounterIndex ?? 0}-${stage}-${resolution?.id ?? ""}`,
      ownPlayerId: playerId,
      title,
      subtitle,
      helperText,
      accentColor: "#b7773e",
      disabled: !playing,
      statusLabel: mode === "waiting" ? (en ? "Waiting" : "Warte") : undefined,
      stats: [
        { label: en ? "Health" : "Leben", value: `${hero?.health ?? 0}/8` },
        { label: en ? "Fame" : "Ruhm", value: String(hero?.fame ?? 0), highlighted: true },
        { label: "Gold", value: String(hero?.gold ?? 0) },
        { label: en ? "Gear power" : "Ausrüstung", value: `+${hero?.items.reduce((sum, item) => sum + item.attack, 0) ?? 0}` }
      ],
      choices,
      scene: camp ? "camp" : "dungeon",
      roomRule: !camp ? encounter?.rule : undefined,
      preparedPower: game.preparedPower ?? 0,
      campResults: stage === "camp_reveal" ? (game.campResults ?? []).map((entry) => ({
        playerName: entry.playerName, action: campActions[entry.action].name[locale], symbol: campActions[entry.action].symbol,
        healthDelta: entry.healthDelta, goldDelta: entry.goldDelta, powerDelta: entry.powerDelta,
        cards: entry.cards.map((card) => ({ ...card, artKey: card.effect ?? card.kind }))
      })) : undefined,
      hand,
      pendingCard,
      handTitle: en ? "Your hand" : "Deine Hand",
      handHint: readyPhase ? (ownContinueSubmitted ? waitingCopy : (en ? "Read the recap, then mark Ready for the next room." : "Lies die Zusammenfassung und melde dich bereit für den nächsten Raum."))
        : mode === "waiting" ? waitingCopy
        : mode === "response" ? (en ? "Tap a card, choose a target, then play it." : "Tippe eine Karte an, wähle ein Ziel und spiele sie aus.")
          : (en ? "Action cards can be played in the reaction phase." : "Aktionskarten spielst du in der Reaktionsphase."),
      handPlayable: mode === "response",
      targets: (game.heroes ?? []).map((entry) => ({ id: entry.playerId, name: entry.name })),
      targetRequiredEffects: ["intrigue", "false_bill", "ward", "jam", "heal", "fortune"],
      targetForbiddenSelfEffects: ["intrigue", "false_bill", "jam"],
      teamFeed: revealedActions,
      resolution: resultCopy,
      readyPhase,
      continueLabel: en ? "Continue when ready" : "Weiter, wenn alle bereit sind",
      readySubmitted: ownContinueSubmitted,
      readyLabel: ownContinueSubmitted ? (en ? "Ready ✓" : "Bereit ✓") : (en ? "Ready" : "Bereit"),
      passLabel: en ? "Pass" : "Passen",
      playLabel: en ? "Play card" : "Karte spielen",
      onPlayCard: (cardId: string, targetPlayerId?: string) => send("dungeon_card_response", { cardId, ...(targetPlayerId ? { targetPlayerId } : {}) }),
      onPass: () => send("dungeon_card_response"),
      onContinue: () => send("dungeon_continue")
    };
  }
} as const;
