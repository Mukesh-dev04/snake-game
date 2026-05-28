import { useEffect, useState } from "react";
import {
  FaArrowUp,
  FaArrowDown,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";
function App() {
  const [food, setFood] = useState([0, 0]);
  // const [snakePosition, setSnakePosition] = useState([0, 0]);
  // const [snakeLength, setSnakeLength] = useState(3);
  const [foodCount, setFoodCount] = useState(0);
  const [currentDirection, setCurrentDirection] = useState("left");
  const maxX = 59;
  const maxY = 59;
  const [state, setState] = useState("start"); //start||playing||end

  const [snake, setSnake] = useState([
    [0, 57],
    [0, 58],
    [0, 59],
  ]);

  const oppositeDirections = {
    left: "right",
    right: "left",
    top: "bottom",
    bottom: "top",
  };

  useEffect(() => {
    generateFood();
  }, []);

  const generateFood = () => {
    setFood([Math.floor(Math.random() * 60), Math.floor(Math.random() * 60)]);
  };

  const moveSnake = (direction) => {
    if (oppositeDirections[currentDirection] === direction) {
      return;
    }
    setCurrentDirection(direction);

    setSnake((prevSnake) => {
      const newSnake = [...prevSnake];

      const head = newSnake[newSnake.length - 1];

      let [y, x] = head;

      switch (direction) {
        case "right":
          x += 1;
          break;

        case "left":
          x -= 1;
          break;

        case "top":
          y -= 1;
          break;

        case "bottom":
          y += 1;
          break;

        default:
          break;
      }
      if (y < 0 || y > maxY || x < 0 || x > maxX) {
        setState("end");
        return prevSnake;
      }

      const newHead = [y, x];

      newSnake.push(newHead);

      if (newHead[0] === food[0] && newHead[1] === food[1]) {
        generateFood();
        setFoodCount((prev) => prev + 1);
      } else {
        newSnake.shift();
      }

      return newSnake;
    });
  };

  useEffect(() => {
    if (state !== "playing") return;

    const interval = setInterval(() => {
      moveSnake(currentDirection);
    }, 150);

    return () => clearInterval(interval);
  }, [currentDirection, state]);

  const startGame = () => {
    setSnake([
      [0, 57],
      [0, 58],
      [0, 59],
    ]);

    setCurrentDirection("left");

    setFoodCount(0);

    generateFood();

    setState("playing");
  };

  return (
    <>
      <div className="h-screen bg-blue-200">
        <header className="p-4">
          <h1 className="text-4xl font-bold uppercase text-center">
            SNAKE GAME
          </h1>
        </header>

        <main className="p-4">
          <div className="h-152 w-152 border-3 mx-auto relative bg-green-300">
            <div
              className="absolute w-3 h-3 bg-red-400 z-10 rounded-full"
              style={{
                top: `${food[0] * 10}px`,
                left: `${food[1] * 10}px`,
              }}
            />
            {snake.map((part, index) => (
              <div
                key={index}
                className="absolute w-3 h-3 bg-gray-700 rounded-full"
                style={{
                  top: `${part[0] * 10}px`,
                  left: `${part[1] * 10}px`,
                }}
              />
            ))}
          </div>
        </main>

        <footer className="w-full flex items-center justify-center">
          <div className="grid grid-cols-3 gap-2">
            <button className="w-10 h-10"></button>

            <button
              className="w-12 h-12 border rounded-lg bg-white shadow flex items-center justify-center hover:bg-gray-100 active:scale-95 transition"
              onClick={() => moveSnake("top")}
            >
              <FaArrowUp />
            </button>

            <button className="w-10 h-10"></button>

            <button
              className="w-12 h-12 border rounded-lg bg-white shadow flex items-center justify-center hover:bg-gray-100 active:scale-95 transition"
              onClick={() => moveSnake("left")}
            >
              <FaArrowLeft />
            </button>

            <button className="w-10 h-10"></button>

            <button
              className="w-12 h-12 border rounded-lg bg-white shadow flex items-center justify-center hover:bg-gray-100 active:scale-95 transition"
              onClick={() => moveSnake("right")}
            >
              <FaArrowRight />
            </button>

            <button className="w-10 h-10"></button>

            <button
              className="w-12 h-12 border rounded-lg bg-white shadow flex items-center justify-center hover:bg-gray-100 active:scale-95 transition"
              onClick={() => moveSnake("bottom")}
            >
              <FaArrowDown />
            </button>

            <button className="w-10 h-10"></button>
          </div>
        </footer>
      </div>
      {state !== "playing" && (
        <div
          className="
    fixed inset-0
    bg-black/50
    flex items-center justify-center
    z-50
  "
        >
          <div
            className="
      bg-white
      p-8
      rounded-2xl
      shadow-xl
      text-center
      w-80
    "
          >
            <h2 className="text-3xl font-bold mb-4">
              {state === "start" ? "Snake Game" : "Game Over"}
            </h2>

            <p className="mb-4 text-lg">Score: {foodCount}</p>

            <button
              onClick={startGame}
              className="
          px-6 py-3
          bg-black
          text-white
          rounded-xl
          hover:scale-105
          transition
        "
            >
              {state === "start" ? "Start Game" : "Restart"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
