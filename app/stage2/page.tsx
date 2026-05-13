import { Header } from "@/src/components/Organisms/Header/header";
import { GamePage } from "@/src/components/Templates/GamePage/gamePage";

export default function Stage_2(){
    return(
        <>
            <Header />
            <GamePage level="2" name="do Pedro" message="Genial! Ficou direitinho" img="./pedro_2.png" page="/stage3" margin_left="-450px" margin_top="-250px"/>
        </>
    )
}