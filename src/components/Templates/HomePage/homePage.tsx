import { StartButton } from "@/src/components/Molecules/startButton/button"
import * as S from "./homePage.styles"
import Link from 'next/link';

export const HomePage = ()=>{
    return(
        <>
            <S.Container>
                <img className="bia_1" src="./bia_1.png" alt="" />  
                <h1>O Mouse</h1>
                <p>Vamos praticar suas abilidades com o mouse!</p>
                <img className="pedro_1" src="./pedro_1.png" alt="" />
                <Link href={"/stage1"}>
                    <StartButton background_color="" text="Começar"/>
                </Link>
            </S.Container>
        </>
    )
}