import { useState } from "react";
import "./Virtuallist.css";

const LIST_HEIGHT = 500;
const ROW_HEIGHT = 42;
const OVERSCAN = 5;

function Virtuallist({ data = [], renderRow }) {
  const [scrollTop, setScrollTop] = useState(0);

  const startIndex = Math.max(
    Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN,
    0
  );

  const visibleCount = Math.ceil(LIST_HEIGHT / ROW_HEIGHT);

  const renderedRowCount = Math.min(
    data.length - startIndex,
    visibleCount + OVERSCAN * 2
  );

  const handleScroll = (e) => {
    setScrollTop(e.target.scrollTop);
  };

  return (
    <div
      className="infinite-scroll"
      style={{ height: LIST_HEIGHT }}
      onScroll={handleScroll}
    >
      <div style={{ height: data.length * ROW_HEIGHT }}>
        <div
          style={{
            transform: `translateY(${startIndex * ROW_HEIGHT}px)`
          }}
        >
          {data
            .slice(startIndex, startIndex + renderedRowCount)
            .map((item, index) => (
              <div
                key={startIndex + index}
                style={{ height: ROW_HEIGHT }}
                className="row"
              >
                {renderRow(item)}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default Virtuallist;