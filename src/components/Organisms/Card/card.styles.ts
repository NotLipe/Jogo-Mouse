import styled from "styled-components"

type GameProps = {
    level?: string;
    name?: string;
    message?: string;
    img?: string;
    margin_top?: string;
    margin_left?: string;
}

export const Container = styled.div`
    display: flex;
    background-color: #ffff;
    height: 600px;
    width: 1000px;
    outline: 3px solid;
    border-radius: 20px;
    position: relative;

    .ball {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: red;
        position: absolute;
        cursor: pointer;
        transition: 0.50s;
    }
    
    h1{
        font-size: 40px;
        padding: 20px;
        color: #ffff;
    }
`

export const Circle = styled.div<GameProps>`
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-color: red;
    position: absolute;
    cursor: pointer;
    transition: 0.50s;
`