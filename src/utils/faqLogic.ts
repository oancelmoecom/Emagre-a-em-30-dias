export function toggleFaqItem(currentOpenIndex: number | null, clickedIndex: number): number | null {
  if (clickedIndex < 0) {
    return currentOpenIndex;
  }
  return currentOpenIndex === clickedIndex ? null : clickedIndex;
}
