import { useReducer } from "react";
import MatrixContext from "./matrixContext";

const generateMatrix = (rows, cols, fn) =>
  Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => fn(i, j))
  );

const addMatrices = (a, b) =>
  a.map((row, i) => row.map((cell, j) => cell + b[i][j]));

const subtractMatrices = (a, b) =>
  a.map((row, i) => row.map((cell, j) => cell - b[i][j]));

const multiplyMatrices = (a, b) => {
  const m = a.length;
  const n = a[0].length;
  const p = b[0].length;
  const result = Array.from({ length: m }, () =>
    Array.from({ length: p }, () => 0)
  );
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < p; j++) {
      for (let k = 0; k < n; k++) {
        result[i][j] += a[i][k] * b[k][j];
      }
    }
  }
  return result;
};

const initialState = {
  rows: "",
  cols: "",
  matrixA: null,
  matrixB: null,
  matrixSum: null,
  matrixSub: null,
  matrixMul: null,
};

const matrixReducer = (state, action) => {
  switch (action.type) {
    case "SET_ROWS":
      return { ...state, rows: action.payload };
    case "SET_COLS":
      return { ...state, cols: action.payload };
    case "GENERATE": {
      const r = parseInt(state.rows, 10);
      console.log(r);
      const c = parseInt(state.cols, 10);
      if (!r || !c || r < 1 || c < 1) {
        return state;
      }
      const newMatrixA = generateMatrix(r, c, (i, j) => i + j);
      const newMatrixB = generateMatrix(r, c, (i, j) => i * j);
      return {
        ...state,
        matrixA: newMatrixA,
        matrixB: newMatrixB,
        matrixSum: null,
        matrixSub: null,
        matrixMul: null,
      };
    }
    case "ADD": {
      if (!state.matrixA || !state.matrixB) {
        return state;
      }
      const sum = addMatrices(state.matrixA, state.matrixB);
      return { ...state, matrixSum: sum };
    }

    case "RESET":
      return initialState;

    default:
      return state;
  }
};

const MatrixProvider = ({ children }) => {
  const [state, dispatch] = useReducer(matrixReducer, initialState);

  return (
    <MatrixContext.Provider
      value={{
        state,
        dispatch,
      }}
    >
      {children}
    </MatrixContext.Provider>
  );
};

export default MatrixProvider;
