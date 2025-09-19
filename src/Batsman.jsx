import { useState } from "react"

export default function Batsman(){
    // Set state
    const [runs,setRuns]=useState(0);
    const [six,setSix]=useState(0);

    // function
    const handleSingles=()=>{
        const updatedRun=runs+1;
        setRuns(updatedRun)
    }
    const handleFours=()=>{
        const updatedRun=runs+4;
        setRuns(updatedRun)
    }
    const handleSixs=()=>{
        const updatedRun=runs+6;
        const updatedSix=six+1;
        setSix(updatedSix);
        setRuns(updatedRun);
    }

    // Styles
    const batsmanStyle={
        border: '2px solid green',
        borderRadius: '10px',
        margin:'10px',
        padding:'10px'
    }
    return(
        <div style={batsmanStyle}>
            <h3>Player : Bangla Batsman</h3>
            <p>Sixes : {six}</p>
            {
                runs>=50 && <p>Your Score: 50</p>
            }
            <h1>Score: {runs}</h1>
            <button onClick={handleSingles}>Singles</button>
            <button onClick={handleFours}>Four</button>
            <button onClick={handleSixs}>Six</button>
        </div>
    )
}