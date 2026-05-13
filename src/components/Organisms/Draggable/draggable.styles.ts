import styled from "styled-components";

export const Container = styled.div`
    .draggable {
        width: 150px;
        height: 150px;
        background-color: red;
        background-position: center;
        background-repeat: no-repeat;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        position: absolute;
        cursor: grab;
        border-radius: 10px;
        user-select: none;
    }
    .drop-zone {
        width: 180px;
        height: 180px;
        background-color: black;
        background-position: center;
        background-repeat: no-repeat;
        opacity: 50%;
        position: absolute;
        transform: translate(-50%, -50%);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        transition: 0.3s;
        margin-top: ${(props) => props.margin_top ?? '0px'};
        margin-left: ${(props) => props.margin_left ?? '0px'};
    }
`