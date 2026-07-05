import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { increment, decrement } from "./Redux/Slices/counterSlice";


function App() {

  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="w-screen flex gap-10 items-center p-4">
      <button onClick={() => {
        dispatch(increment())
      }} 
      className="border-2 border-black p-2">increment</button>

      <div>{count}</div>

      <button onClick={() => {
        dispatch(decrement())
      }}
       className="border-2 border-black p-2">decrement</button>
    </div>
  );
}

export default App;
