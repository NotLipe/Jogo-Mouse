import * as S from "./button.styles"

type ButtonProps = {
    text?: string;
    background_color: string;
}

export const StartButton = ({text, background_color}: ButtonProps)=>{
    return(
        <S.Container>
            <button background-color={background_color}>
                {text}
            </button>
        </S.Container>
    )
}