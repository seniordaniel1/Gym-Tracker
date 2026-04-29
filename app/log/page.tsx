"use client";

import { useState } from "react";

type Set = {
  weight: number;
  reps: number;
};

type Exercise = {
  name: string;
  sets: Set[];
};
export default function Log() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [exerciseName, setExerciseName] = useState("");
  const handleExerciseAdd = () => {
    setExercises([...exercises, { name: exerciseName, sets: [] }]);
    setExerciseName("");
  };

  const removeExercise = (exerciseIndex: number) => {
    const copy = [...exercises];
    copy.splice(exerciseIndex, 1);
    setExercises(copy);
  }

  const addSet = (exerciseIndex: number) => {
    const copy = [...exercises];
    copy[exerciseIndex].sets.push({ weight: 0, reps: 0 });
    setExercises(copy);
  };

  const removeSet = (setIndex: number,exerciseIndex: number) => {
    const copy = [...exercises];
    copy[exerciseIndex].sets.splice(setIndex, 1);
    setExercises(copy);
  };

  const updateSet = (
    exerciseIndex: number,
    setIndex: number,
    type: string,
    value: number,
  ) => {
    const copy = [...exercises];
    if (type === "weight") {
      copy[exerciseIndex].sets[setIndex].weight = value;
    } else {
      copy[exerciseIndex].sets[setIndex].reps = value;
    }
    setExercises(copy);
  };

  const changeName = (name: string, index: number) => {
    const copy = [...exercises];
    copy[index].name = name;
    setExercises(copy);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Log Workout</h1>

      <div className="flex gap-2 mb-8">
        <input
          value={exerciseName}
          type="text"
          placeholder="Exercise name"
          onChange={(e) => setExerciseName(e.target.value)}
          className="bg-gray-800 text-white px-4 py-2 rounded-lg outline-none flex-1 placeholder-gray-500"
        />
        <button
          onClick={handleExerciseAdd}
          className="bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded-lg font-semibold transition-colors"
        >
          Add Exercise
        </button>
      </div>

      {exercises.map((exercise, i) => (
        <div
          key={i}
          className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-4"
        >
          <div className="flex items-center justify-between mb-5">
            <input
              className="bg-transparent text-xl font-bold outline-none border-b border-transparent focus:border-gray-600 transition-colors w-full mr-4"
              value={exercise.name}
              onChange={(e) => changeName(e.target.value, i)}
              placeholder="Exercise name"
            />
            <button
              onClick={() => removeExercise(i)}
              className="text-gray-600 hover:text-red-400 text-sm transition-colors whitespace-nowrap"
            >
              Remove
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2 text-gray-500 text-xs uppercase tracking-wider mb-3 px-1">
            <span>Set</span>
            <span>Weight (lbs)</span>
            <span>Reps</span>
            <span></span>
          </div>

          {exercise.sets.map((set, j) => (
            <div key={j} className="grid grid-cols-4 gap-2 mb-2 items-center">
              <span className="text-gray-500 text-sm font-medium">{j + 1}</span>
              <input
                type="number"
                value={set.weight}
                onChange={(e) =>
                  updateSet(i, j, "weight", Number(e.target.value))
                }
                className="bg-gray-800 text-white px-3 py-2 rounded-lg outline-none focus:ring-1 focus:ring-blue-500 text-sm"
              />
              <input
                type="number"
                value={set.reps}
                onChange={(e) =>
                  updateSet(i, j, "reps", Number(e.target.value))
                }
                className="bg-gray-800 text-white px-3 py-2 rounded-lg outline-none focus:ring-1 focus:ring-blue-500 text-sm"
              />
              <button
                onClick={() => removeSet(j, i)}
                className="text-gray-600 hover:text-red-400 text-sm transition-colors"
              >
                ✕
              </button>
            </div>
          ))}

          <button
            onClick={() => addSet(i)}
            className="mt-5 text-blue-400 hover:text-blue-300 text-sm font-semibold transition-colors"
          >
            + Add Set
          </button>
        </div>
      ))}

      {exercises.length > 0 && (
        <button className="w-full bg-green-600 hover:bg-green-500 py-3 rounded-xl font-bold text-lg mt-2 transition-colors">
          Save Workout
        </button>
      )}
    </div>
  );
}
