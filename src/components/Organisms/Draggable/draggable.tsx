import { styleText } from "util"
import * as S from "./draggable.styles"
import { useState, useRef, useEffect } from "react";

export function Draggable(){
    const [position, setPosition] = useState({ x: 150, y: 300 });
  const [isInside, setIsInside] = useState(false);
  const [posHandler, setPosHandler] = useState(true)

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

  useEffect(()=> {
          const randomX = Math.random() * 600
          const randomY = Math.random() * 600
  
          if(posHandler == true){
              setPosition({x: randomX, y: randomY,});
          }
      }, [])

  return (
    <>
        <S.Container>
            <>
                <div>
                    <div ref={dropZoneRef} className={`drop-zone ${isInside ? "active" : ""}`} style={{left: `${position.x}px`, top: `${position.y}px`,}} />
                    <div ref={draggableRef} className="draggable" onMouseUp={handleMouseUp} onMouseMove={handleMouseMove} onMouseDown={handleMouseDown} style={{left: position.x,top: position.y,}} />
                </div>
            </>
        </S.Container>
    </>
    )
}