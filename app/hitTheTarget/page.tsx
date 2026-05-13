import { Board } from "@/src/components/Organisms/Board/board";
import { Header } from "@/src/components/Organisms/Header/header";
import Movement from "@/src/components/Organisms/Movement/movement";

export default function hitTheTarget(){
    return(
        <>
            <Header />
            <Board level="Fácil"/>
        </>
    )
}