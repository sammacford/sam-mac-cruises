import { Link } from "react-router-dom";
import { FLAGSHIP_SAILING, type Sailing } from "../data/sailings";

export const RECOMMEND_OPTION = "Not sure — let Sam recommend";

/**
 * Cabin choice cards for the flagship (DESIGN-DIRECTION.md): the four
 * cabin categories plus a "Not sure — let Sam recommend" card. No fares
 * are invented — every card states that the price is confirmed by the
 * agent. With an `onChoose` handler (the homepage) a choice pre-fills
 * the message form; without one it links into the reservation flow.
 */
export function CabinCards({
  sailing = FLAGSHIP_SAILING,
  onChoose,
}: {
  sailing?: Sailing;
  onChoose?: (cabin: string) => void;
}) {
  const cards = [
    ...sailing.cabinCategories.map((c) => ({
      name: c.name,
      description: c.description,
      recommend: false,
    })),
    {
      name: RECOMMEND_OPTION,
      description:
        "Tell us how you like to travel — sleep-in quiet, a view of the water, room to spread out — and Sam will recommend the cabin that fits you and your budget.",
      recommend: true,
    },
  ];

  return (
    <div className="cabin-grid">
      {cards.map((card) => (
        <article
          key={card.name}
          className={`cabin-card${card.recommend ? " cabin-card-recommend" : ""}`}
        >
          <h3>{card.name}</h3>
          <p>{card.description}</p>
          <p className="cabin-price-note">Price confirmed by your agent</p>
          {onChoose ? (
            <button type="button" className="btn" onClick={() => onChoose(card.name)}>
              Choose {card.name === RECOMMEND_OPTION ? "this way" : card.name}
            </button>
          ) : (
            <Link className="btn" to={`/reserve/${sailing.id}`}>
              Choose {card.name === RECOMMEND_OPTION ? "this way" : card.name}
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}
