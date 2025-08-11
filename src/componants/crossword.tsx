import { useState } from "react";
import type { CrosswordData, CrosswordCell } from "./types";

interface CrosswordProps {
  data: CrosswordData;
}

export default function Crossword({ data }: CrosswordProps) {
  const { size, grid } = data;

  const [answers, setAnswers] = useState<string[][]>(
    Array.from({ length: size }, () => Array(size).fill(""))
  );

  const handleChange = (row: number, col: number, value: string) => {
    if (/^[A-Za-z]?$/.test(value)) {
      const newAnswers = answers.map(r => [...r]);
      newAnswers[row][col] = value.toUpperCase();
      setAnswers(newAnswers);
    }
  };

  return (
  <div className="flex justify-center">
    <div
      className="grid"
      style={{
        gridTemplateColumns: `repeat(${size}, 40px)`
      }}
    >
      {grid.map((row: CrosswordCell[], rIdx: number) =>
        row.map((cell, cIdx: number) => (
          <div
            key={`${rIdx}-${cIdx}`}
            className={`border border-gray-400 w-10 h-10 flex items-center justify-center ${
              cell === null ? "bg-black" : ""
            }`}
          >
            {cell === null ? null : (
              <input
                type="text"
                maxLength={1}
                className="w-full h-full text-center uppercase outline-none"
                value={answers[rIdx][cIdx]}
                onChange={(e) =>
                  handleChange(rIdx, cIdx, e.target.value)
                }
              />
            )}
          </div>
        ))
      )}
    </div>
  </div>
);

}
