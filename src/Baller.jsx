import { useState } from "react"

export default function Baller(){

    const [balls,setBalls]=useState(0);
    const [wideBalls,setWideBalls]=useState(0);
    const [noBalls,setNoBalls]=useState(0);
    const [totalBall,setTotalBall]=useState(0);

    const handleBalls=()=>{
        const updateBalls=balls+1;
        // total
        const updateTotalBall=totalBall+1;
        setTotalBall(updateTotalBall);
        setBalls(updateBalls);

    }
    const handleWideBalls=()=>{
        const updateWideBalls=wideBalls+1;
        setWideBalls(updateWideBalls)
        //Number of balls 
        const updateBalls=balls+1;
        setBalls(updateBalls);
        // total
        const updateTotalBall=totalBall+1;
        setTotalBall(updateTotalBall);
       

    }
    const handleNoBalls=()=>{
        const updateNoBalls=noBalls+1;
        setNoBalls(updateNoBalls)
        // total
        const updateTotalBall=totalBall+1;
        setTotalBall(updateTotalBall);
    }


    return(
        <div style={{
            color:'blue',
            border: '2px solid',
            borderRadius: '20px',
            textAlign:'left',
            padding:'10px'
            
        }}>
            <h2>Bowler: Sakib-Al-Hasan</h2>
            <h3>Ball No.: {balls}</h3>
            <h3>Wide Ball: {wideBalls}</h3>
            <h3>No Ball: {noBalls}</h3>
            <p>Total Ball: {totalBall}</p>

            <button onClick={handleBalls}>Balls</button>
            <button onClick={handleWideBalls}>Wide Ball</button>
            <button onClick={handleNoBalls}>No Ball</button>

        </div>
    )
}