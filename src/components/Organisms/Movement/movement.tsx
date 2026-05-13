"use client";
import { useState, useRef, useEffect } from "react";
import * as S from "./movement.styles"
import Link from "next/link";
import { StartButton } from "../../Molecules/startButton/button";

type GameProps = {
  level?: string;
  name?: string;
  message?: string;
  img?: string;
  page: string;
  margin_top?: string;
  margin_left?: string;
}

export default function Movement({level, img, name, message, page, margin_top, margin_left}: GameProps) {
  const [position, setPosition] = useState({ x: 150, y: 300 });
  const [isInside, setIsInside] = useState(false);
  const [dropPosition, setDropPosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const dragging = useRef(false);
  const offset = useRef({ x: 0, y: 0 });

  const draggableRef = useRef(null);
  const dropZoneRef = useRef(null);

  function handleMouseDown(e) {
    dragging.current = true;
    offset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  }

  function handleMouseMove(e) {
    if (!dragging.current) return;

    setPosition({
      x: e.clientX - offset.current.x,
      y: e.clientY - offset.current.y,
    });
  }

  function handleMouseUp() {
    dragging.current = false;

    const dragRect = draggableRef.current.getBoundingClientRect();
    const dropRect = dropZoneRef.current.getBoundingClientRect();

    const isOverlapping =
      dragRect.left < dropRect.right &&
      dragRect.right > dropRect.left &&
      dragRect.top < dropRect.bottom &&
      dragRect.bottom > dropRect.top;

    if (isOverlapping) {
      setIsInside(true);
    } else {
      setIsInside(false);
    }
  }

  useEffect(() => {
    if (!cardRef.current) return;

    const card = cardRef.current.getBoundingClientRect();
    const randomX = Math.random() * (card.width);
    const randomY = Math.random() * (card.height);

    setDropPosition({
      x: randomX,
      y: randomY,
    });
  }, []);

  return (
    <>
        <S.Container img={img} page={page}>
            {!isInside && (
                <>
                    <h1>Nivel {level}</h1>
                    <div onMouseMove={handleMouseMove} onMouseUp={handleMouseUp}>
                        <S.Card ref={cardRef} page={page} margin_top={margin_top} margin_left={margin_left}>
                            <div ref={dropZoneRef} className={`drop-zone ${isInside ? "active" : "" }`} style={{position: "absolute",   left: dropPosition.x, top: dropPosition.y,}} />
                        </S.Card>
                        <div ref={draggableRef} className="draggable" onMouseDown={handleMouseDown} style={{left: position.x,top: position.y}} />
                    </div>
                    <h2>Arraste a imagem colorida para o alvo</h2>
                </>
            )}
            {isInside && (
                <>
                    <h1>{message}</h1>
                    <h2>Vamos para a proxima atividade!</h2>
                    <Link href={page}>
                        <StartButton background_color="" text="Continuar" />
                    </Link>
                    <img className="bia_e_pedro" src="./bia_e_pedro.png" alt="" />
                </>
            )}
        </S.Container>
    </>
  );
}