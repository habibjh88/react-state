import { useState } from 'react';

export function useMyReducer(reducer, initialState){
    const [state, setState] = useState(initialState);

    function dispatch(action){
        const newState = reducer(state, action)

        if(state !== newState){
            setState(newState);
        }
    }

    return [state, dispatch]
}