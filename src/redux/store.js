import { configureStore } from '@reduxjs/toolkit';

const initialState = {
    value: 0,
};

// Reducer function
function reducer(state = initialState, action) {
    switch (action.type) {
        case 'INCREMENT':
            return { value: state.value + action.payload };
        case 'DECREMENT':
            return { value: state.value - 1 };
        case 'RESET':
            return { value: 0 };
        default:
            return state;
    }
}

export const store = configureStore({
    reducer,
});