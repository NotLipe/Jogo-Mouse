import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 717px;
    background-image: linear-gradient(to top, purple, #c972ff);
    
    h1{
        font-size: 40px;
        padding: 20px;
        color: #ffff;
    }

    article{
        display: flex;
        flex-direction: column;
        margin-right: 100px;
    }

    section{
        display: flex;
    }
`