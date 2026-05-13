"use client";
import { useEffect, useState } from "react"
import * as S from "./gamePage.styles"
import { StartButton } from "@/src/components/Molecules/startButton/button";
import Link from 'next/link';

type GameProps = {
    level?: string;
    name?: string;
    message?: string;
    img?: string;
    page: string;
    margin_top?: string;
    margin_left?: string;
}

export const GamePage = ({level, img, name, message, page, margin_top, margin_left}: GameProps)=>{
    const [isGameComplete, setIsGameComplete] = useState(false)
    const [position, setPosition] = useState({x: 100, y: 100})
    const [posHandler, setPosHandler] = useState(true)

    useEffect(()=> {
        const containerWidth = 700;
        const containerHeight = 400;
        const imgSize = 150;
        const randomX = Math.random() * (containerWidth - imgSize);
        const randomY = Math.random() * (containerHeight - imgSize);

        if(posHandler == true){
            setPosition({x: randomX, y: randomY,});
        }
    }, [])



    return(
        <>
            <S.Container page={page} style={{left: `${position.x}px`, top: `${position.y}px`,}}>
                {!isGameComplete && (
                    <>
                        <h1>Nível {level}</h1>
                        <S.Card page={page}>
                            <img className="item" src={img} alt="" onClick={()=>{setIsGameComplete(true)}} style={{left: `${position.x}px`, top: `${position.y}px`,}}/>
                        </S.Card>
                        <h2>
                            Clique na Imagem {name} dentro do bloco
                        </h2>
                    </>
                )}
                {isGameComplete && (
                    <>
                        <h1>{message}</h1>
                        <h2>Vamos para a proxima atividade!</h2>
                        <Link href={page}>
                            <StartButton background_color="" text="Continuar" />
                        </Link>
                        <img className="bia_e_pedro" src="./bia_e_pedro.png" alt="" />
                    </>
                )}
            </S.Container>
        </>
    )
}