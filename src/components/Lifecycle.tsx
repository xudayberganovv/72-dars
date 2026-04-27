import { useEffect } from "react";
const LifecycleTest=()=>{
    const [count,setCount]=useState(0);
    useEffect(()=>{
        console.log("Component mounted");

},[count]);

    const handleClick=()=>{
        setCount(count=>count+1);
    }
    return(
        <>
        <h1>Hello</h1>
        <button onClick={handleClick}>increment</button>
        <h2>Count:{count}</h2>
        </>
    );
}

export default LifecycleTest;
        