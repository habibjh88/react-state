import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

function Redux() {
  const count = useSelector((state) => state.value);
  const dispatch = useDispatch();

  return (
      <div style={{ textAlign: 'center', marginTop: 50 }}>
        <h1>Redux Counter (Without Toolkit)</h1>
        <h2>{count}</h2>
        <div>
          <button onClick={() => dispatch({ type: 'INCREMENT', payload:2 })}>+</button>
          <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
          <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
        </div>
          <hr/>
      </div>
  );
}

export default Redux;