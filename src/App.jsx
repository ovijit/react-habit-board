import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [habitName, setHabitName] = useState("");
  const [habits, setHabits] = useState(() => {
    const savedHabits = localStorage.getItem("habits");
    return savedHabits ? JSON.parse(savedHabits) : [];
  });

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  function addHabit(e) {
    e.preventDefault();

    if (habitName.trim() === "") return;

    const newHabit = {
      id: Date.now(),
      name: habitName,
      count: 0,
    };

    setHabits([newHabit, ...habits]);
    setHabitName("");
  }

  function increaseCount(id) {
    setHabits(
      habits.map((habit) =>
        habit.id === id ? { ...habit, count: habit.count + 1 } : habit
      )
    );
  }

  function decreaseCount(id) {
    setHabits(
      habits.map((habit) =>
        habit.id === id && habit.count > 0
          ? { ...habit, count: habit.count - 1 }
          : habit
      )
    );
  }

  function deleteHabit(id) {
    setHabits(habits.filter((habit) => habit.id !== id));
  }

  return (
    <main className="app">
      <section className="card">
        <h1>React Habit Board</h1>
        <p>Track small habits and practice React state.</p>

        <form onSubmit={addHabit} className="form">
          <input
            type="text"
            placeholder="Example: Read 10 pages"
            value={habitName}
            onChange={(e) => setHabitName(e.target.value)}
          />
          <button>Add Habit</button>
        </form>

        <div className="habit-list">
          {habits.length === 0 ? (
            <p className="empty">No habits yet. Add your first one.</p>
          ) : (
            habits.map((habit) => (
              <div className="habit" key={habit.id}>
                <div>
                  <h2>{habit.name}</h2>
                  <p>Completed {habit.count} times</p>
                </div>

                <div className="actions">
                  <button onClick={() => decreaseCount(habit.id)}>-</button>
                  <span>{habit.count}</span>
                  <button onClick={() => increaseCount(habit.id)}>+</button>
                  <button
                    className="delete"
                    onClick={() => deleteHabit(habit.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

export default App;