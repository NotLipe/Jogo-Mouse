import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    height: 717px;
    width: 100%;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-image: linear-gradient(to top, purple, #c972ff);
    color: #ffff;
    font-size: 40px;
    position: relative;

    .pedro_1{
        height: 598px;
        width: 350px;
        position: absolute;
        display: flex;
        margin-left: 1200px;
        margin-top: 119px;
    }

    .bia_1{
        height: 598px;
        width: 350px;
        position: absolute;
        display: flex;
        margin-top: 119px;
        margin-right: 1250px;
    }

    .startButton{
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 100px;
        height: 100px;
        width: 300px;
        font-size: 36px;
        border-radius: 20px;
        background-color: #c972ff;
        color: white;
        border: 0px;
        cursor: pointer;
        transition-duration: 400ms;
    }
    
    button:hover{
        background-color: #ffff;
        color: black;
    }

    button:active{
        transform: scale(0.95);
    }
`

