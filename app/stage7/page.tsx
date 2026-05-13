import { Header } from "@/src/components/Organisms/Header/header";
import Movement from "@/src/components/Organisms/Movement/movement";

export default function Stage_7(){
    return(
        <>
            <Header />
            <Movement level="7" message="Na mosca!" img="./bia_3.png" page="/hitTheTarget" margin_left="1000px" margin_top="300px"/>
        </>
    )
}