import React, { useState } from 'react';

// Custom Hook
export function useMyReducer(reducer, initialState) {
    const [state, setState] = useState(initialState);

    function dispatch(action) {
        const newState = reducer(state, action);

        if (state !== newState) {
            setState(newState);
        }
    }

    return [state, dispatch];
}


// Reducer Function
function reducer(state, action) {
    switch (action.type) {
        case 'increment':
            return { count: state.count + (action.payload || 1) };
        case 'decrement':
            return { count: Math.max(0, state.count - (action.payload || 1)) };
        case 'reset':
            return { count: 0 };
        default:
            return state;
    }
}

const initialState = { count: 0 };

function CustomReducer() {
    const [state, dispatch] = useMyReducer(reducer, initialState);

    return (
        <div style={{ textAlign: 'center', marginTop: 50 }}>
            <h1>Custom useMyReducer Hook (with payload)</h1>
            <h2>{state.count}</h2>
            <div>
                <button onClick={() => dispatch({ type: 'increment', payload: 5 })}>+5</button>
                <button onClick={() => dispatch({ type: 'decrement', payload: 2 })}>-2</button>
                <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
            </div>
            <hr/>
        </div>
    );
}

export default CustomReducer;