import React, { useState, useEffect, useRef } from "react";
import "./DagDrop.css";

const initialData = {
  todo: ["Apple", "Banana"],
  progress: ["Orange"],
  done: []
};

export default function DagDrop() {
  const [columns, setColumns] = useState(initialData);
  const [dragItem, setDragItem] = useState(null);
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const [overColumn, setOverColumn] = useState(null);
  const dragItemRef = useRef(null);
  const sourceRef = useRef(null);
  const overColumnRef = useRef(null);

  // START DRAG
  const handlePointerDown = (e, item, col, index) => {
    e.preventDefault();

    const data = { item, index };

    setDragItem(data);
    dragItemRef.current = data;

    sourceRef.current = col;

    setDragPos({ x: e.clientX, y: e.clientY });

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  // MOVE
  const handlePointerMove = (e) => {
    setDragPos({ x: e.clientX, y: e.clientY });

    const el = document.elementFromPoint(e.clientX, e.clientY);
    const columnEl = el?.closest("[data-column]");

    if (columnEl) {
      setOverColumn(columnEl.dataset.column);
      overColumnRef.current = columnEl.dataset.column;
    } else {
      setOverColumn(null);
      overColumnRef.current = null;
    }
  };

  // DROP
  const handlePointerUp = () => {
    const currentItem = dragItemRef.current;
    const source = sourceRef.current;
    const target = overColumnRef.current;

    if (currentItem && source && target) {
      setColumns((prev) => {
        const newCols = { ...prev };

        // remove from source
        newCols[source] = [...newCols[source]];
        newCols[source].splice(currentItem.index, 1);

        // add to target
        newCols[target] = [...newCols[target]];
        newCols[target].push(currentItem.item);

        return newCols;
      });
    }

    // RESET
    setDragItem(null);
    dragItemRef.current = null;

    sourceRef.current = null;

    setOverColumn(null);
    overColumnRef.current = null;

    window.removeEventListener("pointermove", handlePointerMove);
    window.removeEventListener("pointerup", handlePointerUp);
  };

  // CLEANUP
  useEffect(() => {
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  return (
    <div className="board">
      {Object.keys(columns).map((col) => (
        <div
          key={col}
          className={`column ${overColumn === col ? "drag-over" : ""}`}
          data-column={col}
        >
          <h2>{col.toUpperCase()}</h2>

          {columns[col].map((item, index) => (
            <div
              key={index}
              className="card"
              onPointerDown={(e) =>
                handlePointerDown(e, item, col, index)
              }
              style={{
                opacity: dragItem?.item === item ? 0.3 : 1
              }}
            >
              {item}
            </div>
          ))}
          {overColumn === col && dragItem && (
            <div className="placeholder" />
          )}
        </div>
      ))}

      {dragItem && (
        <div
          className="dragging"
          style={{
            top: dragPos.y,
            left: dragPos.x
          }}
        >
          {dragItem.item}
        </div>
      )}
    </div>
  );
}