import React, { useState } from 'react'

const Updater = () => {
    const [count, setCount] = useState(0);

    

    const handleClicked = () => {
        if(count > 0) {
            setCount(count - 1 );
        }
        
        
    }


    const handleClick = () => {
        setCount(count + 1);
        
    }



    return (
        <div style={{ display: 'flex', textAlign: 'center', alignItems: 'center', justifyContent: 'center',  height: '100vh', width :'100%'}}>
            <button onClick={handleClick}>count is : {count}</button>
            {/* <button onClick={handleClicked}>Minus</button> */}
        </div>
    )
}

export default Updater
