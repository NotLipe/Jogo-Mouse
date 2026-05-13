import { Header } from "@/src/components/Organisms/Header/header";
import Movement from "@/src/components/Organisms/Movement/movement";

export default function Stage_6(){
    return(
        <>
            <Header />
            <Movement level="6" message="Você é mesmo um Gênio!" img="./cyber_2.png" page="/stage7" margin_left="1000px" margin_top="300px"/>
        </>
    )
}