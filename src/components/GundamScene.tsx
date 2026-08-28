"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

const frames = [
  { src: "/mecha-fullbody-v1.png", label: "Front", mirror: false },
  { src: "/mecha-view-side-v1.png", label: "Left profile", mirror: false },
  { src: "/mecha-view-rear-threequarter-v1.png", label: "Left rear", mirror: false },
  { src: "/mecha-view-back-v1.png", label: "Rear", mirror: false },
  { src: "/mecha-view-rear-threequarter-v1.png", label: "Right rear", mirror: true },
  { src: "/mecha-view-side-v1.png", label: "Right profile", mirror: true },
];
const hardpoints = [{x:50,y:16},{x:35,y:29},{x:51,y:35},{x:68,y:49},{x:43,y:64},{x:59,y:80}];

export function GundamScene({ onSelect }: { onSelect: (index: number) => void }) {
  const [frame,setFrame] = useState(0);
  const [zoom,setZoom] = useState(1);
  const dragStart = useRef<number|null>(null);
  const startFrame = useRef(0);
  return <div className="gundam-scene gundam-turntable" aria-label={`High-resolution Gundam turntable, ${frames[frame].label} view`}
    onPointerDown={(event)=>{dragStart.current=event.clientX;startFrame.current=frame;event.currentTarget.setPointerCapture(event.pointerId)}}
    onPointerMove={(event)=>{if(dragStart.current===null)return;const steps=Math.round((event.clientX-dragStart.current)/72);setFrame(((startFrame.current-steps)%frames.length+frames.length)%frames.length)}}
    onPointerUp={()=>{dragStart.current=null}} onPointerCancel={()=>{dragStart.current=null}}
    onWheel={(event)=>setZoom(value=>Math.min(1.55,Math.max(.78,value-event.deltaY*.0008)))}>
    <motion.div className="gundam-turntable__figure" animate={{scale:zoom}} transition={{type:"spring",stiffness:170,damping:24}}>
      <AnimatePresence initial={false} mode="popLayout"><motion.img key={`${frames[frame].src}-${frames[frame].mirror}`} src={frames[frame].src} alt={`Full-body Gundam, ${frames[frame].label} view`} draggable={false} initial={{opacity:0,scale:.985}} animate={{opacity:1,scale:1,scaleX:frames[frame].mirror?-1:1}} exit={{opacity:0,scale:1.015}} transition={{duration:.22,ease:"easeOut"}}/></AnimatePresence>
      {frame===0?<div className="turntable-hardpoints">{hardpoints.map((point,index)=><button key={index} className="scene-hardpoint" style={{left:`${point.x}%`,top:`${point.y}%`}} onPointerDown={event=>event.stopPropagation()} onClick={()=>onSelect(index)} aria-label={`Open project ${index+1}`}>{String(index+1).padStart(2,"0")}</button>)}</div>:null}
    </motion.div>
    <div className="turntable-angle" aria-hidden="true"><span>{frames[frame].label}</span><i>{String(frame+1).padStart(2,"0")} / {String(frames.length).padStart(2,"0")}</i></div>
  </div>;
}
