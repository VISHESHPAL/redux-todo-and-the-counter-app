import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset, incrementby } from "./reduxcounter/CreateSlice";

function App() {
  const count = useSelector((state) => state.counter.value);

  const dispatch = useDispatch();
  return (
    <div>
      <h1>COUNT IS : {count}</h1>

      <button onClick={()=> dispatch(increment())}>INCREMENT BY 1</button>
      <button onClick={()=> dispatch(decrement())}>DECREMENT BY 1</button>
      <button onClick={()=> dispatch(reset())}>RESET </button>
      <button onClick={()=> dispatch(incrementby(5))}>INCREMENT BY 5</button>
    </div>
  );
}

export default App;
