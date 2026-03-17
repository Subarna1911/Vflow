import React from "react";
import { NavLink } from "react-router-dom";
import { cards } from '../constant/data.js';

const cardClass = "bg-surface-bg px-8 py-4 rounded-lg border-2 border-accent-lilac hover:bg-accent-lightpink hover:border-secondary-dark cursor-pointer text-center";

export default function Navbar({ onNavigate }) {
  return (
    <nav className="grid md:grid-cols-4 grid-rows-2 gap-4 px-3 py-4">
      {cards.map((card) => (
        <NavLink
          key={card.id}
          to={card.to}
          onClick={onNavigate}
          className={`${cardClass} ${card.tall ? "row-span-2" : ""}`}
        >
          {card.label}
        </NavLink>
      ))}
    </nav>
  );
}