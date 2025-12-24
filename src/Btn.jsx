 import { useState } from "react";
function Count(){
    let [count,setCount]=useState(0);

    function Counter(){
        setCount(count+1)
        console.log(count)
    }

    return(
        <div>
            <h1>count={count}</h1>
            <button onClick={Counter}>count={count}</button>
        </div>
    )
}
export default Count