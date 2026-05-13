import { Header } from "@/src/components/Organisms/Header/header";
import { GamePage } from "@/src/components/Templates/GamePage/gamePage";

export default function Stage_3(){
    return(
        <>
            <Header />
            <GamePage level="4" name="do Cyber" message="Você acertou mais uma!" img="./cyber_2.png" page="/stage5" margin_left="-450px" margin_top="200px"/>
        </>
    )
}