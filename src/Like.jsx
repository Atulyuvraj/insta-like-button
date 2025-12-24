import { useState } from "react";
export default function Like(){
    let [isLike,setisLike]=useState(false)
    let [click,setclick]=useState(0)
    console.log({click})
function toggle(){
    setisLike(!isLike)
    setclick(click+1)

    console.log(isLike)
    }
    return(
        <div>
            <p >click={click}</p>
        <p onClick={toggle}>
             {isLike ? (<i className
             ="fa-solid fa-heart"></i>) :( <i className="fa-regular fa-heart"></i>)}
             </p>
       

        </div>
    )

}