import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@nextui-org/button";
import CallBackForm from "@/components/callBackForm.tsx";

gsap.registerPlugin(ScrollTrigger);

// Интерфейс для данных карточек
interface CardData {
  title?: string;
  description?: string;
  features: string[]; // Список того, что входит в тариф
  blockStyles: string;
  titleStyles?: string;
  descriptionStyles?: string;
  buttonTitle?: string;
  featuresStyle?: string;
  buttonStyle?: string;
}

const Tariffs: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null); // Ссылка на блок с карточками
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setOpen] = useState(false);
  const [selectedTariff, setSelectedTariff] = useState<string>(""); // Храним выбранный тариф


  const cardsData: CardData[] = [
    {
      title: "“Гибкость”",
      description: "Для тех, кто ценит свободу и не привязан к долгосрочным обязательствам",
      features: [
        "30 дней",
        "Доступ к платформе 24/7",
        "Простой интерфейс",
        "Неограниченное кол-во пользователей",
        "Автоматические обновления",
      ],
      featuresStyle: "text-black/80",
      buttonTitle: "8 500 тенге / месяц",
      buttonStyle: "text-black bg-gray-100",
      blockStyles: "bg-white",
      titleStyles: "md:text-4xl text-2xl text-black font-semibold md:w-[40vw]",
      descriptionStyles: "md:text-xl mb-5 text-black/60 w-[80%] text-sm",
    },
    {
      title: "“Время = деньги”",
      description:
        "Для тех, кто ценит стабильность и хочет получить максимальную выгоду",
      features: [
        "365 дней",
        "Доступ к платформе 24/7",
        "Простой интерфейс",
        "Неограниченное кол-во пользователей",
        "Автоматические обновления",
      ],
      featuresStyle: "text-white/80",
      buttonTitle: "85 500 тенге / год",
      buttonStyle: "bg-neutral-800 text-white",
      blockStyles: "bg-black/90",
      titleStyles: "md:text-4xl text-white text-2xl font-semibold w-[70vw]",
      descriptionStyles: "md:text-xl mb-5 text-white/60 w-[80%] text-sm",
    }
  ];

  useEffect(() => {
    // Анимация для заголовка "Основные моменты" с использованием ScrollTrigger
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
      }
    );

    // Анимация для карточек с задержкой для каждой карточки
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
        }
      );
    }
  }, []);

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        const video = entry.target.querySelector("video") as HTMLVideoElement;

        if (video) {
          if (entry.isIntersecting) {
            video.pause();
            video.currentTime = 0;
            video
              .play()
              .catch((error) => console.warn("Видео не может быть запущено:", error));
          } else {
            video.pause();
            video.currentTime = 0;
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: "0px",
      threshold: 0.6, // 50% видимости элемента
    });

    // Пока что не используем видео, можно оставить для будущих изменений
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (sectionRef.current) {
      const handleScroll = () => {
        const scrollLeft = sectionRef.current!.scrollLeft;
        const card = sectionRef.current!.children[0] as HTMLElement;
        const cardWidth = card.getBoundingClientRect().width; // Точная ширина одной карточки
        const currentIndex = Math.round(scrollLeft / cardWidth);
        setActiveIndex(currentIndex);
      };

      sectionRef.current.addEventListener("scroll", handleScroll);
      return () => sectionRef.current?.removeEventListener("scroll", handleScroll);
    }
  }, []);

  const scrollToCard = (index: number) => {
    if (sectionRef.current) {
      const scrollLeft = sectionRef.current!.scrollLeft;
      const card = sectionRef.current!.children[0] as HTMLElement;
      const cardWidth = card.getBoundingClientRect().width; // Точная ширина одной карточки
      const currentIndex = Math.round(scrollLeft / cardWidth);

      sectionRef.current.scrollTo({
        left: cardWidth * index,
        behavior: "smooth",
      });
      setActiveIndex(currentIndex);
    }
  };

  const handleOpenForm = (tariff: string | undefined) => {
    setSelectedTariff(tariff || ""); // Если тариф undefined, передаем пустую строку
    setOpen(true); // Открываем форму
  };

  return (
    <div id={'tariffs'} className="w-screen mt-20 md:h-screen relative">
      <span className="main-title md:text-5xl text-3xl mx-[5%] opacity-0 font-semibold">
        Тарифный план
      </span>

      <div
        ref={sectionRef}
        className="flex overflow-x-scroll overflow-y-hidden md:mt-10 mt-5 px-[5%] scrollbar-hide snap-x snap-mandatory"
      >

        {cardsData.map((item, index) => (
          <div
            key={index}
            className={`flex justify-center items-center gap-2 w-[calc(100%-5%)] md:w-[calc(70%-2%)] md:mr-[1.5%] mr-[3%] rounded-[2em] min-h-[70vh] md:h-[90vh] shrink-0 snap-center overflow-hidden ${item.blockStyles}`}
          >
            <div
              className="absolute inset-0 z-10 flex flex-col gap-2 top-8 left-8 md:top-10 md:left-10">
              <span className={`${item.titleStyles}`}>{item.title}</span>
              {item.description && (
                <span className={`${item.descriptionStyles}`}>
        {item.description}
      </span>
              )}
              <ul className={`${item.featuresStyle} md:text-xl text-medium`}>
                {item.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="list-disc mt-3 ml-5">
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="w-full mt-auto mb-24">
                <Button
                  className={`text-medium px-8 h-12 md:text-xl md:h-16 ${item.buttonStyle} backdrop-blur-2xl font-medium`}
                  onPress={() => handleOpenForm(`${item.title}, ${item.buttonTitle}`)}>
                  Выбрать за {item.buttonTitle}
                </Button>
              </div>
            </div>

          </div>
        ))}

        {/* Динамическая пагинация */}
        <div
          className="absolute items-center bg-white/50 backdrop-blur-2xl bottom-5 md:bottom-5 px-[5%] py-[4%] md:px-[2%] md:py-[1.5%] rounded-3xl left-1/2 -translate-x-1/2 flex gap-3">
          {cardsData.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToCard(index)}
              className={`transition-all duration-500 ${
                activeIndex === index
                  ? "w-10 h-2 bg-black opacity-50"
                  : "w-2 h-2 bg-black opacity-30"
              } rounded-full`}
            />
          ))}
        </div>
      </div>

      <CallBackForm
        selectedTariff={selectedTariff}
        isOpen={isOpen}
        onClose={() => setOpen(false)}
      />
    </div>
  );
};

export default Tariffs;
