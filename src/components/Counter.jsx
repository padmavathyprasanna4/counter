import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset } from "../features/CounterSlice";

export default function Counter() {
  const value = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div style={{ padding: 24, maxWidth: 420, margin: "40px auto", fontFamily: "Arial" }}>
      <h1>Redux Counter</h1>

      <div style={{ fontSize: 48, fontWeight: 700, margin: "16px 0" }}>
        {value}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => dispatch(decrement())} style={btnStyle}>
          - Decrement
        </button>
        <button onClick={() => dispatch(increment())} style={btnStyle}>
          + Increment
        </button>
        <button onClick={() => dispatch(reset())} style={btnStyle}>
          Reset
        </button>
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #ccc",
  cursor: "pointer",
};
