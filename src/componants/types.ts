
export type CrosswordCell = string | null; 
// string = letter (or ""), null = black square

export interface CrosswordData {
  size: number;
  grid: CrosswordCell[][];
  clues: {
    across: Record<number, string>;
    down: Record<number, string>;
  };
}
