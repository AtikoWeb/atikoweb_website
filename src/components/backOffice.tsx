import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Тип карточек
export interface CardData {
  title?: string;
  description?: string;
  type?: "image" | "video";
  src?: string;
  imageStyles?: string;
  videoStyles?: string;
  titleStyles?: string;
  descriptionStyles?: string;
  blockStyles: string;
}

// Пропсы компонента
interface CardsSliderProps {
  title?: string;
  id?: string;
  cards: CardData[];
}

const CardsSlider = ({
  title = "BackOffice",
  id = "backOffice",
  cards = [],
}: CardsSliderProps) => {
  const videoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    gsap.fromTo(
      ".main-title",
      { opacity: 0, y: -50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".main-title",
          start: "top 80%",
          end: "bottom top",
          toggleActions: "play none none none",
        },
      },
    );

    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current?.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom top",
            toggleActions: "play none none none",
          },
        },
      );
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target.querySelector("video") as HTMLVideoElement;

          if (video) {
            if (entry.isIntersecting) {
              video.pause();
              video.currentTime = 0;
              video.play().catch(console.warn);
            } else {
              video.pause();
              video.currentTime = 0;
            }
          }
        });
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.6,
      },
    );

    videoRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (sectionRef.current) {
      const handleScroll = () => {
        const scrollLeft = sectionRef.current!.scrollLeft;
        const card = sectionRef.current!.children[0] as HTMLElement;
        const cardWidth = card.getBoundingClientRect().width;

        setActiveIndex(Math.round(scrollLeft / cardWidth));
      };

      sectionRef.current.addEventListener("scroll", handleScroll);

      return () =>
        sectionRef.current?.removeEventListener("scroll", handleScroll);
    }
  }, []);

  const scrollToCard = (index: number) => {
    if (sectionRef.current) {
      const card = sectionRef.current!.children[0] as HTMLElement;
      const cardWidth = card.getBoundingClientRect().width;

      sectionRef.current.scrollTo({
        left: cardWidth * index,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-screen mt-20 md:h-screen relative" id={id}>
      <span className="main-title md:text-5xl text-3xl mx-[5%] opacity-0 font-semibold">
        {title}
      </span>

      <div
        ref={sectionRef}
        className="flex overflow-x-scroll overflow-y-hidden md:mt-10 mt-5 px-[5%] scrollbar-hide snap-x snap-mandatory"
      >
        {cards.map((item, index) => (
          <div
            key={index}
            ref={(el) => {
              if (item.type === "video") videoRefs.current[index] = el;
            }}
            className={`flex justify-center items-center gap-2 w-[calc(100%-5%)] md:w-[calc(70%-2%)] md:mr-[1.5%] mr-[3%] rounded-[2em] h-[60vh] md:h-[90vh] shrink-0 snap-center overflow-hidden ${item.blockStyles}`}
          >
            {item.type === "image" && (
              <img
                alt="Card content"
                className={`w-full h-full ${item.imageStyles}`}
                src={item.src}
              />
            )}
            {item.type === "video" && (
              <video
                autoPlay
                muted
                playsInline
                className={`w-full h-full shadow-none ${item.videoStyles}`}
                controls={false}
                src={item.src}
              />
            )}
            {item.title && (
              <div className="absolute inset-0 z-10 flex flex-col gap-1 top-8 left-8 md:top-10 md:left-10 pointer-events-none">
                <span className={item.titleStyles}>{item.title}</span>
                {item.description && (
                  <span className={item.descriptionStyles}>
                    {item.description}
                  </span>
                )}
              </div>
            )}
          </div>
        ))}

        {/* Pagination */}
        <div className="absolute items-center bg-white/50 backdrop-blur-2xl bottom-5 md:bottom-5 px-[5%] py-[4%] md:px-[2%] md:py-[1.5%] rounded-3xl left-1/2 -translate-x-1/2 flex gap-3">
          {cards.map((_, index) => (
            <button
              key={index}
              className={`transition-all duration-500 ${
                activeIndex === index
                  ? "w-10 h-2 bg-black opacity-50"
                  : "w-2 h-2 bg-black opacity-30"
              } rounded-full`}
              onClick={() => scrollToCard(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CardsSlider;
