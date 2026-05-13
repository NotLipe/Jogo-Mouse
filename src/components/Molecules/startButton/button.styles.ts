import styled from "styled-components";

type ButtonProps = {
    text?: string;
    color?: string;
}

export const Container = styled.div<ButtonProps>`

    button{
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 100px;
        height: 100px;
        width: 300px;
        font-size: 36px;
        border-radius: 20px;
        background-color: ${(props) => props.color ?? '#c972ff'};
        color: white;
        border: 0px;
        cursor: pointer;
        transition-duration: 400ms;
        text-decoration: none;
    }
    
    button:hover{
        background-color: #ffff;
        color: black;
    }

    button:active{
        transform: scale(0.95);
    }
`