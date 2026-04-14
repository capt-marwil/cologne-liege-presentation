import { activeDeckId } from "./deck-config.js";

export async function loadDeck() {
  const deckUrl = new URL(
    `./content/decks/${activeDeckId}/slides.json`,
    window.location.href
  );
  deckUrl.searchParams.set("t", Date.now().toString());

  const response = await fetch(deckUrl, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Deck konnte nicht geladen werden: ${response.status}`);
  }

  const payload = await response.json();
  return payload.deck;
}
