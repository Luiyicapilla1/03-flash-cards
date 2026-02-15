import { useState } from "react";
import Card from "../card/card";
import "./cardsBoard.css";
import ProgressBar from "../progressBar/progressBar";

export default function CardsBoard() {
  const cards = [
    {
      question: "¿Cuál es la diferencia entre == y === en JavaScript?",
      answer:
        "La diferencia es que == compara valores realizando coerción de tipos (convierte automáticamente los tipos si son diferentes), mientras que === compara tanto el valor como el tipo sin hacer conversiones. Por ejemplo, 5 == '5' es true, pero 5 === '5' es false. Por buenas prácticas se recomienda usar === para evitar comportamientos inesperados.",
    },
    {
      question: "¿Qué es un closure en JavaScript?",
      answer:
        "Un closure es una función que tiene acceso a las variables de su ámbito externo incluso después de que la función externa haya terminado su ejecución. Esto permite mantener estado privado. Se produce cuando una función interna recuerda el entorno en el que fue creada.",
    },
    {
      question: "¿Qué es el Virtual DOM en React?",
      answer:
        "El Virtual DOM es una representación en memoria del DOM real. Cuando el estado de un componente cambia, React crea una nueva versión del Virtual DOM, la compara con la anterior mediante un proceso llamado diffing y actualiza únicamente las partes necesarias del DOM real, mejorando así el rendimiento.",
    },
    {
      question: "¿Cuál es la diferencia entre useState y useRef en React?",
      answer:
        "useState se utiliza para manejar estado reactivo y provoca un re-render cuando su valor cambia. useRef almacena un valor mutable que persiste entre renders pero no provoca re-render cuando cambia. useRef se usa comúnmente para acceder a elementos del DOM o almacenar valores que no necesitan actualizar la vista.",
    },
    {
      question: "¿Qué hace el hook useEffect en React?",
      answer:
        "useEffect permite ejecutar efectos secundarios en componentes funcionales, como llamadas a APIs, suscripciones o timers. Puede ejecutarse en cada render, solo al montar el componente o cuando cambian ciertas dependencias, dependiendo del array de dependencias que se le pase como segundo argumento.",
    },
  ];

  const [activeCard, setActiveCard] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const nextCardHandler = () => {
    if (activeCard + 1 <= cards.length - 1) {
      setActiveCard((prev) => prev + 1);
      setShowAnswer(false);
    }
  };

  const previousCardHandler = () => {
    if (activeCard - 1 >= 0) {
      setActiveCard((prev) => prev - 1);
      setShowAnswer(false);
    }
  };

  const showCardHandler = () => {
    setShowAnswer(!showAnswer);
  };

  const barPositions = () => {
    if (
      activeCard + 1 > (cards.length * 25) / 100 &&
      activeCard + 1 < (cards.length * 50) / 100
    ) {
      return { width: "25%" };
    }

    if (
      activeCard + 1 > (cards.length * 50) / 100 &&
      activeCard + 1 < (cards.length * 75) / 100
    ) {
      return { width: "50%" };
    }

    if (
      activeCard + 1 > (cards.length * 75) / 100 &&
      activeCard + 1 < (cards.length * 100) / 100
    ) {
      return { width: "75%" };
    }

    if (activeCard + 1 === (cards.length * 100) / 100) {
      return { width: "90%" };
    }
  };

  return (
    <>
      <h1>Flash Cards</h1>
      <ProgressBar
        numberQuestions={cards.length}
        actualQuestion={activeCard}
        barPosition={barPositions}
      />
      <main className="cards-board">
        <Card>
          {showAnswer ? cards[activeCard].answer : cards[activeCard].question}
        </Card>
        <section className="cards-options">
          <button onClick={previousCardHandler}>{"< Previous"}</button>
          <button onClick={showCardHandler}>
            {showAnswer ? "Hide Answer" : "Show Answer"}
          </button>
          <button onClick={nextCardHandler}>{"Next >"}</button>
        </section>
      </main>
    </>
  );
}
