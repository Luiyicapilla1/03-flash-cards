import "./card.css";

export default function Card({ children }: { children: string }) {
  return <article className="card">{children}</article>;
}
