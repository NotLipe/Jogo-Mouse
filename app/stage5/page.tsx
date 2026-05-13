import { Header } from "@/src/components/Organisms/Header/header";
import Movement from "@/src/components/Organisms/Movement/movement";

export default function Stage_5(){
    return(
        <>
            <Header />
            <Movement level="5" message="Tirou de letra!" img="./pedro_e_cyber.png" page="/stage6"/>
        </>
    )
}