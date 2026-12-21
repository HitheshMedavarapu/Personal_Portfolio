import { motion } from "motion/react";

export const views = ["Classic", "Netflix", "Amazon", "YouTube", "Reddit", "Instagram"];

export default function ViewSwitcher({ mode, onSelect }) {
  return (
    <div className="view-switch" role="group" aria-label="Portfolio mode">
      {views.map(name => (
        <button
          key={name}
          type="button"
          aria-pressed={mode === name}
          className={mode === name ? "active-mode" : ""}
          onClick={() => onSelect(name)}
        >
          {mode === name && (
            <motion.span className="mode-thumb" layoutId="active-mode"
              transition={{ duration: 0.25, ease: "easeOut" }} />
          )}
          <span className="mode-label">{name}</span>
        </button>
      ))}
    </div>
  );
}
