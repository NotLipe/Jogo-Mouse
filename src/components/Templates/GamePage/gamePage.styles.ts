import styled from "styled-components";

type GameProps = {
    level?: string;
    name?: string;
    message?: string;
    img?: string;
    page: string;
    margin_top?: string;
    margin_left?: string;
}

export const Container = styled.div<GameProps>`
    height: 717px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    background-image: linear-gradient(to top, purple, #c972ff);

    h1{
        font-size: 40px;
        padding: 20px;
        color: #ffff;
    }

    h2{
        margin-top: 10px;
        color: #ffff;
    }

    .bia_e_pedro{
        position: absolute;
        height: 550px;
        margin-left: 950px;
        margin-top: 165px;
    }
`

export const Card = styled.div<GameProps>`
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: white;
    height: 500px;
    width: 800px;
    outline: 3px solid;
    border-radius: 20px;
    position: relative;

    .item{
        margin-top: ${(props) => props.margin_top ?? "0px"};
        margin-left: ${(props) => props.margin_left ?? "0px"};
        position: absolute;
    }

    img:hover{
        transform: scale(1.10);
        transition-duration: 200ms;
    }
`