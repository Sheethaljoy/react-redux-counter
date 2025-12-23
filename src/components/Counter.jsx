import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, reset } from '../store/counterSlice'
import './Counter.css'

function Counter() {
    const count = useSelector((state) => state.counter.value)
    const dispatch = useDispatch()

    return (
        <div className="counter">
            <h2>Redux Counter</h2>
            <div className="counter-display">
                <span className="count-value">{count}</span>
            </div>
            <div className="counter-buttons">
                <button
                    className="counter-btn increment-btn"
                    onClick={() => dispatch(increment())}
                >
                    +
                </button>
                <button
                    className="counter-btn decrement-btn"
                    onClick={() => dispatch(decrement())}
                >
                    -
                </button>
                <button
                    className="counter-btn reset-btn"
                    onClick={() => dispatch(reset())}
                >
                    Reset
                </button>
            </div>
        </div>
    )
}

export default Counter