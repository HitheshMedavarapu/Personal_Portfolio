import { ArrowUpRight } from "lucide-react";

export default function Publications() {
  return (
    <section id="publications">
      <div className="wrap">
        <h2><small>03 /</small> Publications</h2>
        <article>
          <div>
            <div className="mono">IEEE · MECON 2022</div>
            <p>International Mobile and Embedded Technology Conference</p>
          </div>
          <div>
            <h3>Flower Identification and Classification applying CNN through Deep Learning Methodologies</h3>
            <a className="pill outline" href="https://ieeexplore.ieee.org/document/9752231" target="_blank" rel="noopener noreferrer">
              Read on IEEE Xplore <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
