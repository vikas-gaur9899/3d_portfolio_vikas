import {Leva ,useControls} from 'leva'
import { Suspense} from 'react'
import {useMediaQuery} from 'react-responsive'
import {PerspectiveCamera} from '@react-three/drei'
import { Canvas } from '@react-three/fiber';
import Mainpic from  "../components/Mainpic";
import CanvasLoader from '../components/Loading';
// import Target from '../components/Target';
import ReactLogo from '../components/ReactLogo';
import Button from "../components/Button";

const Hero = ()=>{
     const isSmall = useMediaQuery({ maxWidth: 440 });
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });
  ///////// i will do it later 
//               const { camZ , poscX , poscY } = useControls("camera",{
//   camZ: { value: 60, min: 10, max: 200, step: 1 },
//   poscX: { value: -60, min: -20, max: 20, step: 0.5 },
//     poscY: { value: -5, min: -20, max: 20, step: 0.5 },
    
// });

/// model position
// const { scale, posX, posY, posZ } = useControls("Model", {
//     scale: { value: 10, min: 1, max: 50, step: 1 },
//     posX: { value: 0, min: -200, max: 200, step: 0.5 },
//     posY: { value: 0, min: -200, max: 200, step: 0.5 },
//     posZ: { value: 0, min: -50, max: 150, step: 0.5 },
//   })

  /// for calculate size 
  //const sizes = calculateSizes(isSmall, isMobile, isTablet);
  return (
    <section className="relative  w-full flex flex-col gap-2 " >
    <section className="min-h-screen w-full flex flex-col relative" id="home" >
      <div className="w-full mx-auto flex flex-col sm:mt-36 mt-20 c-space gap-2">
        <p className="sm:text-3xl text-xl font-medium text-white text-center font-generalsans">
          Hi , I am vikas <span className="waving-hand">👋</span>
        </p>
        <p className="hero_tag text-gray_gradient text-white">Building interactive websites</p>
        </div>
        <div className="w-full h-full absolute inset-0">
        <Canvas className='w-full h-full' >
            <Leva hidden/>
             <Suspense fallback={<CanvasLoader />}>
              <PerspectiveCamera makeDefault position={[-20.0,-11.5,167]} fov={75} />
   
              <Mainpic scale={11} position ={[-47.0,-95.0,0.0]} rotation = {[0,Math.PI/2,0]}/>
             <group>
                {/* <Target position={[-161.0,-137.5,-28.0]} scale ={14}  /> */}
                <ReactLogo position = {[104.0,-11.0,0.0]} scale = {9} />
                
              </group>
              <ambientLight intensity={1}/>
               <directionalLight position={[10,10,10]} intensity={0.5}   />
          </Suspense>  
        </Canvas>

      </div>
     
      </section>
       <div className="w-full flex justify-center z-10 mt-auto mb-4 relative">
    <a href="#contact">
      <Button name="Let's work together" isBeam containerClass="w-fit" />
    </a>
  </div>

      </section>
)
}

export default Hero;