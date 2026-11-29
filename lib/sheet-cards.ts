export type SheetCard = {
  root: HTMLElement;
  hero: HTMLElement;
  title: HTMLElement;
  type: HTMLElement;
  description: HTMLElement;
};

const cards = new Map<string, SheetCard>();

export function registerCard(slug: string, card: SheetCard) {
  cards.set(slug, card);
  return () => {
    if (cards.get(slug) === card) cards.delete(slug);
  };
}

export function getCard(slug: string) {
  const card = cards.get(slug);
  if (!card?.root.isConnected) return undefined;
  return card;
}
