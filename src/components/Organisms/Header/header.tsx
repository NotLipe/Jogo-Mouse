import * as S from "./header.stytles"
import Link from "next/link"

export const Header = () =>{
    return(
        <S.Container>
            <Link href={"/"}>
                <img className="cyber_logo" src="./logo_cyber.png" alt="" />
            </Link>
        </S.Container>
    )
}