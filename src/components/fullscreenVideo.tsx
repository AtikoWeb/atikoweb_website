import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaPause, FaPlay } from "react-icons/fa6";
import { FaRedo } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

function FullscreenVideo() {
  const videoContainerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true); // Состояние для воспроизведения
  const [isEnded, setIsEnded] = useState(false); // Состояние для окончания видео

  useEffect(() => {
    const videoContainer = videoContainerRef.current;
    const video = videoRef.current;

    if (video && videoContainer) {
      // Анимация уменьшения ширины при скролле
      gsap.fromTo(
        videoContainer,
        { width: "100%" },
        {
          width: "90%",
          scrollTrigger: {
            trigger: videoContainer,
            start: "top top", // Когда блок касается верхней части экрана
            end: "bottom top", // Когда нижняя часть блока достигает верха экрана
            scrub: true, // Плавная анимация при прокрутке
          },
        }
      );
    }
  }, []);

  // Функция для переключения состояния видео
  const handlePlayPause = () => {
    const video = videoRef.current;
    if (video) {
      if (video.paused) {
        video.play();
        setIsPlaying(true);
        setIsEnded(false); // Сбрасываем состояние окончания видео при воспроизведении
      } else {
        video.pause();
        setIsPlaying(false);
      }
    }
  };

  // Функция для перезапуска видео
  const handleRestart = () => {
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0; // Сбрасываем видео на начало
      video.play(); // Запускаем видео заново
      setIsPlaying(true); // Устанавливаем состояние на "воспроизведение"
      setIsEnded(false); // Сбрасываем состояние окончания видео
    }
  };

  // Обработчик окончания видео
  const handleEnded = () => {
    setIsPlaying(false); // Устанавливаем состояние на "пауза"
    setIsEnded(true); // Отмечаем, что видео завершилось
  };

  return (
    <div
      ref={videoContainerRef}
      className="relative mt-20 w-full h-screen overflow-hidden mx-auto"
    >
      <div className="relative w-full h-full">
        <video
          ref={videoRef}
          className="absolute rounded-b-2xl top-0 left-0 w-full h-full object-cover"
          autoPlay={true}
          muted={true}
          loop={false}
          playsInline={true}
          controls={false}
          onEnded={handleEnded} // Обработчик окончания видео
        >
          <source src="/burnout.mp4" type="video/mp4" />
        </video>

        {/* Кнопка в правом верхнем углу */}
        <button
          className="absolute top-5 right-5 p-3 bg-white/50 text-black rounded-full shadow-lg"
          onClick={isEnded ? handleRestart : handlePlayPause} // Если видео закончено, показываем "Restart"
        >
          {isEnded ? <FaRedo /> : isPlaying ? <FaPause /> : <FaPlay />}
        </button>
      </div>

      {/* Дополнительный контент поверх видео */}
      <div className="absolute w-[60%] flex-col gap-3 inset-0 flex top-16 left-[5%]">
        <span className="text-white text-3xl md:text-6xl font-bold">
          Хватит выгорать на работе
        </span>
        <span className="text-white/50 text-xl md:text-3xl">
          Перестаньте жить в своем бизнесе
        </span>
      </div>
    </div>
  );
}

export default FullscreenVideo;
