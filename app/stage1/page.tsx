import { Header } from "@/src/components/Organisms/Header/header";
import { GamePage } from "@/src/components/Templates/GamePage/gamePage";

export default function Stage_1(){
    return(
        <>
            <Header />
            <GamePage level="1" name="da Cyber Gênios" message="Muito bem, você é 10!" img="./logo_cyber.png" page="/stage2"/>
        </>
    )
}