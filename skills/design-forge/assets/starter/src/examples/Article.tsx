import { ArrowUpRight, Waves } from "lucide-react";
import { useState } from "react";
import river from "./media/mississippi.webp";

const source = "https://science.nasa.gov/resource/meandering-mississippi/";

export function Article() {
  const [failed, setFailed] = useState(false);
  return (
    <main className="preview-page article-page" id="top">
      <header className="journal-mast">
        <span>
          <Waves size={26} aria-hidden="true" />
          Common Ground
        </span>
        <a href="#reading">Field notes</a>
      </header>
      <article>
        <div className="article-lead">
          <div className="article-heading">
            <p className="article-topic">Earth observation</p>
            <h1>How to read a river’s old course from above</h1>
            <p className="deck">
              Look beyond the Mississippi’s main channel. The floodplain holds a second map, drawn
              in curves the river left behind.
            </p>
          </div>
          <figure>
            {failed ? (
              <p className="image-fallback">
                The satellite image is unavailable here. The original is linked below.
              </p>
            ) : (
              <img
                src={river}
                width={1350}
                height={844}
                onError={() => setFailed(true)}
                alt="A turquoise river winds past detached crescents and a grid of orange fields in a false-color satellite image."
              />
            )}
            <figcaption>
              South of Memphis · Landsat 7, 28 May 2003. <a href={source}>USGS/NASA</a>
            </figcaption>
          </figure>
        </div>
        <div className="reading-grid" id="reading">
          <nav aria-label="In this field note">
            <h2>In this field note</h2>
            <a href="#channel">Follow the channel</a>
            <a href="#bend">Look for a missing bend</a>
            <a href="#fields">Read the field edges</a>
          </nav>
          <div className="prose">
            <section aria-labelledby="channel">
              <h2 id="channel" tabIndex={-1}>
                Follow the channel
              </h2>
              <p>
                Start at the upper right of the image. A wide ribbon of water swings left, turns
                back and runs toward the bottom edge. Trace that continuous line before looking at
                any of the smaller curves.
              </p>
              <p>
                This is a false-color view. The turquoise makes water easy to follow against the
                patchwork of fields. Read the colors as clues to shape and continuity.
              </p>
            </section>
            <section aria-labelledby="bend">
              <h2 id="bend" tabIndex={-1}>
                Look for a missing bend
              </h2>
              <p>
                Now step away from the continuous ribbon. Some crescents of water sit close to the
                channel yet appear to lead nowhere. An oxbow lake forms when a bend is cut off and
                the main flow takes a shorter course.
              </p>
              <p>
                Compare the width and curvature of a detached loop with the bend beside it. The
                resemblance helps explain how water that looks isolated can be part of the river’s
                history.
              </p>
            </section>
            <section aria-labelledby="fields">
              <h2 id="fields" tabIndex={-1}>
                Read the field edges
              </h2>
              <p>
                Across the floodplain, straight boundaries meet long arcs. Follow a row of fields
                until its neat geometry changes. A curved edge can carry the outline of an earlier
                channel into a landscape that is now cultivated.
              </p>
              <p>
                One image can show these traces together. Dating a particular bend takes more
                evidence, such as historical maps or images made at different times.
              </p>
            </section>
            <footer className="article-sources">
              <h2>Sources</h2>
              <a href={source}>
                View the original Landsat image <ArrowUpRight size={15} />
              </a>
              <a href="https://science.nasa.gov/earth/earth-observatory/mississippi-meanders-6887/">
                Read NASA’s account of the changing channel <ArrowUpRight size={15} />
              </a>
            </footer>
          </div>
        </div>
      </article>
      <footer className="journal-foot">
        <span>Common Ground</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
