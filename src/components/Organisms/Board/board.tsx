'use client';
import { Card } from "../Card/card"
import * as S from "./board.styles"
import { useState, useEffect } from "react"

type GameProps = {
    level?: string;
    name?: string;
    message?: string;
    img?: string;
    margin_top?: string;
    margin_left?: string;
}

export function Board({level}: GameProps){
    const [amountseconds, setamountseconds] = useState(59)
    const [minutes, setminutes] = useState (0)
    let [start, setstart] = useState (false)

    useEffect(()=>{
        if(amountseconds === 60){
        setamountseconds(0)
        setminutes((prev) => prev +1  )
        }
        if(start = true){
        setTimeout(()=> {setamountseconds((prev)=> prev -1)},1000);
        }

    })

    return(
        <S.Container>
            <h1>Nível {level}</h1>
            <section>
                <Card />
            </section>
        </S.Container>
    )
}