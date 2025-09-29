import * as THREE from "three";
import { useRef, useEffect, useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF, useVideoTexture } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { CircularProgress } from "@nextui-org/progress"; // Подключаем ScrollTrigger

// Регистрируем ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export function AnimatedModel({ onLoad }: { onLoad: () => void }) {
  const modelRef = useRef<THREE.Group | null>(null);
  const [isAnimated, setIsAnimated] = useState(false);
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  const { scene, nodes } = useGLTF("/iphone.glb");
  const videoTexture = useVideoTexture("phone.mp4");

  useEffect(() => {
    if (scene && modelRef.current && !isAnimated) {
      onLoad();

      gsap.fromTo(
        modelRef.current.position,
        { opacity: 0, y: -10, scale: 0.9 },
        {
          opacity: 1,
          y: isMobile ? -2.5 : -3,
          scale: 1,
          delay: 1.5,
          duration: 2,
          ease: "power2.out",
          onComplete: () => setIsAnimated(true),
        },
      );
    }
  }, [scene, isAnimated, onLoad]);

  useEffect(() => {
    if (nodes["xXDHkMplTIDAXLN"] && videoTexture) {
      const mesh = nodes["xXDHkMplTIDAXLN"] as THREE.Mesh;
      const material = mesh.material;

      const applyVideo = (mat: any) => {
        if (
          mat instanceof THREE.MeshStandardMaterial ||
          mat instanceof THREE.MeshBasicMaterial
        ) {
          mat.map = videoTexture;
          if (mat instanceof THREE.MeshStandardMaterial) {
            mat.emissiveMap = videoTexture;
          }
          mat.needsUpdate = true;
        }
      };

      Array.isArray(material)
        ? material.forEach(applyVideo)
        : applyVideo(material);
    }
  }, [nodes, videoTexture]);

  return (
    <group
      ref={modelRef}
      position={[0, 0, 0]}
      rotation={[Math.PI, -Math.PI / 6, Math.PI]}
      scale={isMobile ? 45 : 50}
    >
      <primitive object={scene} />
      <directionalLight intensity={10} position={[50, 0, 10]} />
    </group>
  );
}

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  useEffect(() => {
    document.body.style.overflow = isLoaded ? "auto" : "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isLoaded]);

  useEffect(() => {
    gsap.fromTo(
      "#model",
      { opacity: 0 },
      {
        opacity: 1,
        ease: "power2.out",
      },
    );

    // Анимация появления текста
    gsap.fromTo(
      "#hero-text",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
      },
    );
  }, []);

  const text = isMobile
    ? "Автоматизация,\n приводящая\n к результатам"
    : "Автоматизация,\n приводящая к результатам";

  const renderText = (text: string) =>
    text.split("\n").map((line, lineIndex) => (
      <div key={lineIndex} className="flex justify-center">
        {line.split(" ").map((word, wordIndex) => (
          <span
            key={wordIndex}
            className="word font-bold sm:text-xl text-[2.8rem] md:text-6xl lg:text-8xl bg-gradient-to-b from-neutral-900 via-neutral-800 to-neutral-500 bg-clip-text text-transparent mx-2"
          >
            {word}
          </span>
        ))}
      </div>
    ));

  return (
    <div className="hero bg-white w-screen h-screen" id="hero">
      <div
        className="px-5 text-center opacity-0 absolute left-0 mt-10 lg:top-28 w-full"
        id="hero-text"
      >
        <div className="flex flex-wrap justify-center">{renderText(text)}</div>
      </div>

      <div
        className="sticky opacity-0 top-0 h-screen overflow-x-hidden"
        id="model"
      >
        <Canvas>
          <Suspense fallback={null}>
            <AnimatedModel onLoad={() => setIsLoaded(true)} />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
}
