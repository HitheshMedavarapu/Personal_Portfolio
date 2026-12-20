import { motion } from "motion/react";

const views = ["Classic", "Netflix", "Amazon", "YouTube", "Reddit", "Instagram"];

export default function ViewSwitcher({ mode, onCycle }) {
  const index = views.indexOf(mode);
  const next = (index + 1) % views.length;

  return (
    <button
      type="button"
      className="view-switch"
      aria-label={`Portfolio mode: ${views[index]}. Next: ${views[next]}`}
      title={`Next: ${views[next]}`}
      onClick={() => onCycle(views[next])}
    >
      {views.map((name, position) => (
        <span key={name} className={index === position ? "active-mode" : ""}>
          {index === position && (
            <motion.span className="mode-thumb" layoutId="active-mode"
              transition={{ duration: 0.25, ease: "easeOut" }} />
          )}
          <span className="mode-label">{name}</span>
        </span>
      ))}
    </button>
  );
}
