
import Crossword from "./componants/crossword";
import type { CrosswordData } from "./componants/types";


const crosswordData: CrosswordData = {
  size: 5,
  grid: [
    ["A", "", "", "L", "E"],
    ["", "", "E", "", ""],
    ["", "", "A", "", ""],
    ["", "", "R", "", ""],
    ["", "", "", "", ""],
  ],
  clues: {
    across: { 1: "Fruit that keeps doctors away" },
    down: { 3: "Opposite of exit" }
  }
};


export default function App() {
  return (
    <div className="flex flex-col items-center  p-4">
      <h1 className="text-xl font-bold mb-4">Griddle</h1>
      <Crossword data={crosswordData} />
    </div>
  );
}


