import React, { useState } from 'react';

const Counter = ({ initialValue = 0 }) => {

    const [count, setCount] = useState(initialValue);

    const increment = () => {
        setCount(prevCount => prevCount + 1);
    };

    const decrement = () => {
        setCount(prevCount => prevCount - 1);
    };

    return (
        <div>
            <p>Current Count: {count}</p>
            <button onClick={decrement}>
                {"Decrement"}
            </button>
            {" "}
            <button onClick={increment}>
                {"Increment"}
            </button>
        </div>
    )
};

export default Counter;
