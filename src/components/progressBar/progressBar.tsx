import "./progressBar.css";

export default function ProgressBar({
  numberQuestions,
  actualQuestion,
  barPosition,
}: {
  numberQuestions: number;
  actualQuestion: number;
  barPosition: () =>
    | {
        width: string;
      }
    | undefined;
}) {
  return (
    <section className="progress-bar">
      <div className="bar" style={barPosition()}></div>
      <p>{actualQuestion + 1 + " of " + numberQuestions}</p>
    </section>
  );
}
