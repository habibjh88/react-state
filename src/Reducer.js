import React, {useReducer} from 'react';

// Define reducer function
function reducer(state, action) {
    switch (action.type) {
        case 'increment':
            return {
                ...state,
                count: state.count + 1,
                age: state.age + 1,
                room: state.room + 1
            };
        case 'decrement':
            return {
                ...state,
                count: state.count - 1,
                age: state.age - 1,
                room: state.room - 1
            };
        case 'reset':
            return initialState;
        default:
            return state;
    }
}

const initialState = {count: 0, age: 36, room: 33};

// 3️⃣ Component
function Reducer() {
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <div style={{textAlign: 'center', marginTop: 50}}>
            <h1>useReducer</h1>
            <h2>Count: {state.count} - Age: {state.age} - Room: {state.room}</h2>

            <div>
                <button onClick={() => dispatch({type: 'increment'})}>+</button>
                <button onClick={() => dispatch({type: 'decrement'})}>-</button>
                <button onClick={() => dispatch({type: 'reset'})}>Reset</button>
            </div>
            <hr/>
        </div>
    );
}

export default Reducer;