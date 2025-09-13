import {gsap } from "gsap";
import React from "react";
import {useRef , useEffect} from "react"

const Svg = ()=>{
    const svgRef = useRef(null);
    const pathRef = useRef(null);
    const originalPath = "M 10 100  Q 650 100 1400 100";
    const handlemouseMOve =(events)=>{
        
      gsap.to(pathRef.current,{
        duration : 0.2,
        attr:{
            d:`M 10 100 Q 650 ${events.clientY} 1400 100 `
        },
        ease:'power3.out'
      })
    } ;
    const handleMouseLeave =(events)=>{
        gsap.to(pathRef.current,{
        duration : 0.8,
        attr:{
            d:originalPath
        },
        ease:"elastic.out(1,0,2)"
      })
    };

    

    return(
        <div style = {{width:'100%' ,paddingRight:'1rem' ,height:"auto" }}  onMouseMove ={handlemouseMOve} onMouseLeave={handleMouseLeave} >
     <svg ref={svgRef} style = {{width:'100%' , display: 'block' , height:'auto'}}  >
       <path ref ={pathRef}d="M 10 100  Q 650 100 1400 100" stroke = "white" fill = "transparent"/>
     </svg >
     </div>
    );

}
export default Svg;