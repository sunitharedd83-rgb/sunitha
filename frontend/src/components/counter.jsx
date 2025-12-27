import { useState } from "react";
function Count(){
    const [value,ValueSet]=useState(0);
    return( 
    <>
        <p>count:{value}</p>
        <button onClick={()=>ValueSet(value+1)}>Increase</button>
        <button onClick={()=>ValueSet(value-1)}>decrease</button>
        <button onClick={()=>ValueSet(value-value)}>reset</button>
    </>
    )
}
export default Count;