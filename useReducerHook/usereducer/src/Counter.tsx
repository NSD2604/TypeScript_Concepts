import { useReducer } from "react";

// 1. Define State type
type State = {
    count: number;
};

// 2. Define Action types
type Action =
    | { type: "INCREMENT" }
    | { type: "DECREMENT" }
    | { type: "RESET" }
    | { type: "INCREMENT_BY"; payload: number };

// 3. Initial State
const initialState: State = { count: 0 };

// 4. Reducer function
function reducer(state: State, action: Action): State {
    switch (action.type) {
        case "INCREMENT":
            return { count: state.count + 1 };
        case "DECREMENT":
            return { count: state.count - 1 };
        case "RESET":
            return { count: 0 };
        case "INCREMENT_BY":
            return { count: state.count + action.payload };
        default:
            return state;
    }
}

// 5. Component without React.FC
function Counter() {
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <div style={{ padding: "1rem" }}>
            <h2>Count: {state.count}</h2>
            <button onClick={() => dispatch({ type: "INCREMENT" })}>+1</button>
            <button onClick={() => dispatch({ type: "DECREMENT" })}>-1</button>
            <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
            <button onClick={() => dispatch({ type: "INCREMENT_BY", payload: 5 })}>
                +5
            </button>
        </div>
    );
}

export default Counter;
