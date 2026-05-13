"use client";
import { useRef, useState, useEffect, use } from "react";
import * as S from "./card.styles";

export const Card = () => {
    const [balls, setBalls] = useState([]);
    const containerRef = useRef(null);
    const [score, setScore] = useState(0);
    const [isGameOn, setIsGameOn] = useState(true)
    const [amountSeconds, setAmountSeconds] = useState(59);

    function createBall() {
        const container = containerRef.current;
        const width = container.clientWidth;
        const height = container.clientHeight;
        const size = 50;

        const newBall = {
            id: Date.now(),
            x: Math.random() * 700,
            y: Math.random() * 500,
            velocityX: Math.random() * 6 - 3,
            velocityY: Math.random() * 6 - 3,
        };
        
        setBalls((prev) => [...prev, newBall]);

        setTimeout(() => {
        removeBall(newBall.id);
        }, 3000);
    }

    function removeBall(id){
        setBalls((prev) =>
        prev.filter((ball) => ball.id !== id)
        );}

    function handleBallClick(id) {
        setScore((prev) => prev + 1);
        setBalls((prev) =>
            prev.filter((ball) => ball.id !== id)
        );
    }

    useEffect(()=>{
        setTimeout(()=> {setAmountSeconds((prev)=> prev -1)},1000);
    })

    useEffect(() => {
        const interval = setInterval(() => {createBall();}, 2000);
        return () => clearInterval(interval);
    }, []);
    

    return(
        <>
        {isGameOn &&(
            <>   
                <section>
                        <article>
                            <h1>Score:</h1>
                            <h1>{score}</h1>
                        </article>
                    </section>
                <S.Container>
                    <div className="container" ref={containerRef}>
                        {balls.map((ball) => (
                            <div key={ball.id} className="ball" onClick={() => handleBallClick(ball.id)}/>
                        ))}
                    </div>
                </S.Container>
            </>
        )}
        {!isGameOn &&(
            <h1>Concluido</h1>
        )}
        </>
    )
}