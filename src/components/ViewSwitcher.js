import { motion } from "motion/react";
import { useState } from "react";

const views = ["Classic", "Netflix", "Amazon", "YouTube", "Reddit", "Instagram"];

export default function ViewSwitcher({ onCycle }) {
  const [index, setIndex] = useState(0);
  const next = (index + 1) % views.length;

  return (
    <button
      type="button"
      className="view-switch"
      aria-label={`Portfolio mode: ${views[index]}. Next: ${views[next]}`}
      title={`Next: ${views[next]} · App layouts coming soon`}
      onClick={() => {
        setIndex(next);
        onCycle();
      }}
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
