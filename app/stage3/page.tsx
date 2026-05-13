import { Header } from "@/src/components/Organisms/Header/header";
import { GamePage } from "@/src/components/Templates/GamePage/gamePage";

export default function Stage_3(){
    return(
        <>
            <Header />
            <GamePage level="3" name="da Bia" message="Você é espetacular!" img="./bia_2.png" page="/stage4" margin_left="450px" margin_top="50px"/>
        </>
    )
}