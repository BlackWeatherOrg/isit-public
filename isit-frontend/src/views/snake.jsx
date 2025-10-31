"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";

const GRID_SIZE = 20;
const CELL_SIZE = 22;
const GAME_SPEED_BASE = 140;
const GAME_SPEED_MIN = 60;

export default function SnakeGame() {
    const [snake, setSnake] = useState([{ x: 8, y: 8 }]);
    const [food, setFood] = useState({ x: 15, y: 15 });
    const [direction, setDirection] = useState("RIGHT"); 
    const [lastTickDirection, setLastTickDirection] = useState("RIGHT"); 
    const [gameOver, setGameOver] = useState(false);
    const [score, setScore] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [highScore, setHighScore] = useState(0);

    const [touchStart, setTouchStart] = useState(null);

    const generateFood = useCallback(() => {
        const newFood = {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE),
        };
        const isOnSnake = snake.some(seg => seg.x === newFood.x && seg.y === newFood.y);
        if (isOnSnake) return generateFood();
        return newFood;
    }, [snake]);

    const resetGame = useCallback(() => {
        setSnake([{ x: 8, y: 8 }]);
        setFood(generateFood());
        setDirection("RIGHT");
        setLastTickDirection("RIGHT");
        setGameOver(false);
        setIsPaused(false);
        setScore(0);
        setIsPlaying(true);
    }, [generateFood]);

    const handleKeyPress = useCallback(
        e => {
            if (
                [
                    "ArrowUp",
                    "ArrowDown",
                    "ArrowLeft",
                    "ArrowRight",
                    " ",
                    "w",
                    "a",
                    "s",
                    "d",
                    "W",
                    "A",
                    "S",
                    "D",
                    "p",
                    "P",
                ].includes(e.key)
            ) {
                e.preventDefault();
            }

            if (e.key === " " && gameOver) {
                resetGame();
                return;
            }

            if ((e.key === "p" || e.key === "P") && isPlaying && !gameOver) {
                setIsPaused(prev => !prev);
                return;
            }

            if (!isPlaying || gameOver || isPaused) return;
            switch (e.key) {
                case "w":
                case "W":
                case "ArrowUp":
                    if (lastTickDirection !== "DOWN") setDirection("UP");
                    break;
                case "s":
                case "S":
                case "ArrowDown":
                    if (lastTickDirection !== "UP") setDirection("DOWN");
                    break;
                case "a":
                case "A":
                case "ArrowLeft":
                    if (lastTickDirection !== "RIGHT") setDirection("LEFT");
                    break;
                case "d":
                case "D":
                case "ArrowRight":
                    if (lastTickDirection !== "LEFT") setDirection("RIGHT");
                    break;
            }
        },
        [gameOver, isPlaying, isPaused, lastTickDirection, resetGame]
    );

    const moveSnake = useCallback(() => {
        if (!isPlaying || gameOver || isPaused) return;

        setSnake(prevSnake => {
            const head = { ...prevSnake[0] };

            switch (direction) {
                case "UP":
                    head.y -= 1;
                    break;
                case "DOWN":
                    head.y += 1;
                    break;
                case "LEFT":
                    head.x -= 1;
                    break;
                case "RIGHT":
                    head.x += 1;
                    break;
            }

            if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
                setGameOver(true);
                setIsPlaying(false);
                setHighScore(prev => {
                    const next = Math.max(prev, score);
                    if (typeof window !== "undefined") {
                        localStorage.setItem("snake_highscore", String(next));
                    }
                    return next;
                });
                return prevSnake;
            }

            if (
                prevSnake.some(
                    (segment, i) => i > 0 && segment.x === head.x && segment.y === head.y
                )
            ) {
                setGameOver(true);
                setIsPlaying(false);
                setHighScore(prev => {
                    const next = Math.max(prev, score);
                    if (typeof window !== "undefined") {
                        localStorage.setItem("snake_highscore", String(next));
                    }
                    return next;
                });
                return prevSnake;
            }

            const newSnake = [head, ...prevSnake];
            if (head.x === food.x && head.y === food.y) {
                setFood(generateFood());
                setScore(prev => prev + 1);
                newSnake.push({ ...prevSnake[prevSnake.length - 1] });
            } else {
                newSnake.pop();
            }
            setLastTickDirection(direction);

            return newSnake;
        });
    }, [direction, food, generateFood, gameOver, isPaused, isPlaying, score]);

    useEffect(() => {
        if (isPlaying && !gameOver && !isPaused) {
            const speed = Math.max(GAME_SPEED_MIN, GAME_SPEED_BASE - score * 4);
            const gameInterval = setInterval(moveSnake, speed);
            return () => clearInterval(gameInterval);
        }
    }, [moveSnake, isPlaying, gameOver, isPaused, score]);

    useEffect(() => {
        if (typeof window !== "undefined") {
            const saved = Number(localStorage.getItem("snake_highscore") || 0);
            setHighScore(saved);
        }
        window.addEventListener("keydown", handleKeyPress);
        return () => window.removeEventListener("keydown", handleKeyPress);
    }, [handleKeyPress]);

    const onTouchStart = e => {
        if (e.changedTouches && e.changedTouches[0]) {
            setTouchStart({ x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY });
        }
    };
    const onTouchEnd = e => {
        if (!isPlaying || gameOver || !touchStart) return;
        const endTouch = e.changedTouches && e.changedTouches[0];
        if (!endTouch) return;
        const dx = endTouch.clientX - touchStart.x;
        const dy = endTouch.clientY - touchStart.y;

        if (Math.abs(dx) > Math.abs(dy)) {
            if (dx > 20 && lastTickDirection !== "LEFT") setDirection("RIGHT");
            if (dx < -20 && lastTickDirection !== "RIGHT") setDirection("LEFT");
        } else {
            if (dy > 20 && lastTickDirection !== "UP") setDirection("DOWN");
            if (dy < -20 && lastTickDirection !== "DOWN") setDirection("UP");
        }
        setTouchStart(null);
    };

    return (
        <div className='min-h-screen bg-gradient-to-br from-emerald-50 to-cyan-100 flex flex-col'>
            <header className='bg-white/80 backdrop-blur-sm shadow-sm border-b'>
                <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='flex justify-between items-center py-4'>
                        <Link
                            href='/'
                            className='inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors bg-white/50 px-4 py-2 rounded-lg border'>
                            <ArrowBackOutlinedIcon fontSize='small' />
                            На главную
                        </Link>
                        <h1 className='text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent'>
                            Змейка
                        </h1>
                        <div className='w-24 text-right'>
                            <div className='text-sm text-gray-500'>Рекорд</div>
                            <div className='text-lg font-bold text-orange-600'>{highScore}</div>
                        </div>
                    </div>
                </div>
            </header>

            <main className='flex-1 flex flex-col items-center justify-center p-4'>
                <div className='bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 max-w-lg w-full border border-white/20'>
                    <div className='flex justify-between items-center mb-8'>
                        <div className='text-center'>
                            <div className='text-sm text-gray-500'>Текущий счет</div>
                            <div className='text-2xl font-bold text-green-600'>{score}</div>
                        </div>

                        <div className='flex gap-3'>
                            {!isPlaying && (
                                <button
                                    onClick={resetGame}
                                    className='bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl'>
                                    {gameOver ? "🎮 Играть снова" : "🚀 Начать игру"}
                                </button>
                            )}
                            {isPlaying && !gameOver && (
                                <button
                                    onClick={() => setIsPaused(p => !p)}
                                    className='bg-white border px-6 py-3 rounded-xl font-semibold transition-all hover:bg-slate-50 text-slate-900'>
                                    {isPaused ? "▶️ Продолжить" : "⏸ Пауза"}
                                </button>
                            )}
                        </div>
                    </div>

                    <div
                        className='relative mb-8 mx-auto'
                        tabIndex={0}
                        onTouchStart={onTouchStart}
                        onTouchEnd={onTouchEnd}>
                        <div
                            className='border-4 border-gray-300 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-100 shadow-inner'
                            style={{
                                width: GRID_SIZE * CELL_SIZE + 8,
                                height: GRID_SIZE * CELL_SIZE + 8,
                            }}>
                            <div
                                style={{
                                    position: "absolute",
                                    left: food.x * CELL_SIZE + 2,
                                    top: food.y * CELL_SIZE + 2,
                                    width: CELL_SIZE - 4,
                                    height: CELL_SIZE - 4,
                                    backgroundColor: "#ef4444",
                                    borderRadius: "40%",
                                    boxShadow: "inset -2px -2px 4px rgba(0,0,0,0.2)",
                                    background:
                                        "radial-gradient(circle at 30% 30%, #f87171, #dc2626)",
                                    border: "1px solid #b91c1c",
                                }}
                            />

                            {snake.map((segment, index) => (
                                <div
                                    key={index}
                                    style={{
                                        position: "absolute",
                                        left: segment.x * CELL_SIZE + (index === 0 ? 1 : 2),
                                        top: segment.y * CELL_SIZE + (index === 0 ? 1 : 2),
                                        width: CELL_SIZE - (index === 0 ? 2 : 4),
                                        height: CELL_SIZE - (index === 0 ? 2 : 4),
                                        backgroundColor: index === 0 ? "#059669" : "#10b981",
                                        background:
                                            index === 0
                                                ? "radial-gradient(circle at 30% 30%, #34d399, #059669)"
                                                : "radial-gradient(circle at 30% 30%, #6ee7b7, #10b981)",
                                        borderRadius: index === 0 ? "6px" : "4px",
                                        border:
                                            index === 0 ? "2px solid #047857" : "1px solid #059669",
                                        boxShadow:
                                            index === 0
                                                ? "0 2px 4px rgba(0,0,0,0.2)"
                                                : "0 1px 2px rgba(0,0,0,0.1)",
                                        zIndex: snake.length - index,
                                    }}
                                />
                            ))}
                        </div>

                        <div
                            className='absolute inset-0 pointer-events-none'
                            style={{
                                backgroundImage: `
                  linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)
                `,
                                backgroundSize: `${CELL_SIZE}px ${CELL_SIZE}px`,
                                width: GRID_SIZE * CELL_SIZE + 8,
                                height: GRID_SIZE * CELL_SIZE + 8,
                            }}
                        />
                    </div>

                    {gameOver && (
                        <div className='text-center mb-6 p-6 bg-red-50 rounded-2xl border border-red-200'>
                            <div className='text-3xl font-bold text-red-600 mb-3'>
                                🎯 Игра окончена!
                            </div>
                            <div className='text-lg text-gray-700 mb-4'>
                                Ваш счет: <span className='font-bold text-green-600'>{score}</span>
                            </div>
                            <div className='text-sm text-gray-500'>
                                Нажмите пробел или кнопку выше, чтобы играть снова
                            </div>
                        </div>
                    )}

                    <div className='text-center space-y-3'>
                        <div className='grid grid-cols-2 gap-4 text-sm text-gray-600'>
                            <div className='bg-gray-50 p-3 rounded-lg text-slate-900'>
                                <div className='font-semibold mb-1'>Управление</div>
                                <div>WASD или стрелки, P — пауза</div>
                            </div>
                            <div className='bg-gray-50 p-3 rounded-lg'>
                                <div className='font-semibold mb-1'>Цель</div>
                                <div>Собирайте красные яблоки</div>
                            </div>
                        </div>

                        <div className='pt-4 border-t border-gray-200'>
                            <p className='text-xs text-gray-500'>
                                Избегайте стен и не врезайтесь в себя!
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
