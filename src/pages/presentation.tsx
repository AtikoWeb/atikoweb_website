import { useState } from "react";

export default function Presentation() {
    const metrics: { label: string; value: string }[] = [
        { label: "Среднемесячная выручка", value: "≈ 2 млн ₸" },
        { label: "Маржинальность", value: "70 - 150%" },
        { label: "Пик в сезон", value: "8 - 10 млн ₸" },
        { label: "Средний чек B2C", value: "7 - 18 тысяч ₸" },
    ];

    const s3BaseUrl: string = "https://s3.twcstorage.ru/21084059-atikofit/pushup/";

    const galleryImages: string[] = [
        "pushup_1.jpeg",
        "pushup_2.jpeg",
        "pushup_3.jpeg",
        "pushup_4.jpeg",
        "pushup_5.jpeg",
        "pushup_6.jpeg",
        "pushup_7.jpeg",
        "pushup_8.jpeg",
    ];

    const reasons: string[] = [
        "Низкий порог входа: все ключевые активы уже собраны",
        "Сниженные риски: бренд, команда и отлаженные процессы готовы",
        "Быстрая окупаемость: меньше 12 месяцев при текущей выручке",
    ];

    const ops: string[] = [
        "Налаженные продажи через офлайн-точки и Instagram",
        "Формирующаяся база постоянных клиентов с повторными покупками",
        "Полная автоматизация учёта и склада",
    ];

    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    return (
      <div className="relative min-h-screen w-full bg-gray-100 text-black p-4 sm:p-6 md:p-8">
          <div className="mx-auto max-w-6xl bg-white rounded-2xl">
              {/* Hero */}
              <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] items-center gap-6 md:gap-10 px-6 sm:px-8 md:px-10 pt-6 sm:pt-8 md:pt-10 pb-4">
                  <div>
                      <div className="inline-flex items-center gap-2 px-4 py-1 bg-rose-500 text-white text-xs font-semibold rounded-full">
                          Готовый действующий бизнес
                      </div>
                      <h1 className="mt-4 text-2xl sm:text-xl md:text-5xl font-extrabold leading-tight">
                          Прибыльный розничный бизнес{" "}
                          <span className="text-rose-600">с постоянным спросом</span>
                      </h1>
                      <p className="mt-2 text-base sm:text-lg text-gray-600 max-w-2xl">
                          100% доля (бренд + операционная модель)
                      </p>

                      {/* CTAs */}
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                          <a
                            href="https://wa.me/77089001150"
                            className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-white bg-rose-600 hover:bg-rose-500 transition font-semibold"
                          >
                              Написать в WhatsApp
                          </a>
                          <a
                            href="tel:77089001150"
                            className="inline-flex cursor-pointer items-center justify-center rounded-2xl px-5 py-3 bg-gray-200 hover:bg-gray-300 text-black transition font-semibold"
                          >
                              Позвонить
                          </a>
                      </div>

                      {/* Reasons */}
                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {reasons.map((r, i) => (
                            <div
                              key={i}
                              className="rounded-2xl bg-gray-100 p-4 text-sm text-gray-800"
                            >
                                <div className="mb-1 text-rose-600 font-semibold">
                                    #{i + 1}
                                </div>
                                <p>{r}</p>
                            </div>
                          ))}
                      </div>
                  </div>

                  {/* Metrics */}
                  <div className="h-full">
                      <div className="rounded-3xl bg-gray-50 p-5 sm:p-6 flex flex-col h-full">
                          <div className="mb-4 text-sm font-semibold text-rose-600">
                              Ключевые метрики
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                              {metrics.map((m, idx) => (
                                <div
                                  key={idx}
                                  className="rounded-2xl bg-white p-4 text-center"
                                >
                                    <div className="text-xl sm:text-2xl font-extrabold">
                                        {m.value}
                                    </div>
                                    <div className="mt-1 text-xs sm:text-sm text-gray-600">
                                        {m.label}
                                    </div>
                                </div>
                              ))}
                          </div>
                          <div className="mt-5 rounded-2xl bg-gray-100 p-4 text-sm text-gray-700">
                              <span className="font-semibold">B2C-сегмент</span>: высокий процент повторных покупок
                          </div>

                          <div className="mt-3 rounded-2xl bg-gray-100 p-4 text-sm text-gray-700">
                              <span className="font-semibold">Лояльность клиентов</span>: высокая вовлечённость и доверие к бренду
                          </div>

                          <div className="mt-3 rounded-2xl bg-gray-100 p-4 text-sm text-gray-700">
                              <span className="font-semibold">Снижение издержек</span>: автоматизация процессов уменьшает ручную работу
                          </div>
                      </div>
                  </div>
              </div>

              {/* Operations & Facts */}
              <div className="px-6 sm:px-8 md:px-10">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                      <div className="rounded-2xl bg-gray-100 p-5">
                          <div className="text-sm font-semibold text-rose-600 mb-2">
                              Операционная модель
                          </div>
                          <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
                              {ops.map((o, i) => (
                                <li key={i}>{o}</li>
                              ))}
                          </ul>
                      </div>

                      <div className="rounded-2xl bg-gray-100 p-5">
                          <div className="text-sm font-semibold text-rose-600 mb-2">
                              Ассортимент
                          </div>
                          <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
                              <li>50+ SKU с устойчивым спросом</li>
                              <li>Сезонные хиты и коллекции</li>
                              <li>Продажи через офлайн и онлайн</li>
                          </ul>
                      </div>

                      <div className="rounded-2xl bg-gray-100 p-5 flex flex-col justify-between">
                          <div>
                              <div className="text-sm font-semibold text-rose-600 mb-2">
                                  Юридически и финансово
                              </div>
                              <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
                                  <li>Нет судебных споров/залогов</li>
                                  <li>Налоговые обязательства закрыты</li>
                                  <li>Договоры с поставщиками</li>
                                  <li>Зарегистрированная торговая марка (правовая защита бренда)</li>
                              </ul>
                          </div>
                      </div>
                  </div>

                  {/* Gallery */}
                  <div className="pb-2 mt-8">
                      <span className="text-xl sm:text-2xl font-bold">Фотографии бизнеса</span>
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-4 gap-4">
                          {galleryImages.map((file, i) => (
                            <img
                              key={i}
                              src={`${s3BaseUrl}${file}`}
                              alt={`business-photo-${i}`}
                              className="w-full h-[44vh] md:h-80 lg:h-60 object-cover rounded-2xl shadow-sm hover:scale-105 transition cursor-pointer"
                              onClick={() => setSelectedImage(`${s3BaseUrl}${file}`)}
                            />
                          ))}
                      </div>
                  </div>

                  {/* Timeline */}
                  <div className="mt-8 pb-8">
                      <span className="text-xl sm:text-xl md:text-2xl font-bold">Этапы совершения сделки</span>
                      <div id="process" className="grid mt-3 grid-cols-1 md:grid-cols-3 gap-4">
                          {[
                              { title: "Ознакомление", desc: "1–3 рабочих дня" },
                              { title: "Встреча", desc: "по согласованию" },
                              { title: "Подписание документов", desc: "~ 3 рабочих дня" },
                          ].map((t, i) => (
                            <div key={i} className="rounded-2xl bg-gray-100 p-4">
                                <div className="text-sm text-rose-600 font-semibold">
                                    Шаг {i + 1}
                                </div>
                                <div className="text-base font-bold mt-1">{t.title}</div>
                                <div className="text-sm text-gray-600">{t.desc}</div>
                            </div>
                          ))}
                      </div>
                  </div>
              </div>
          </div>

          {/* Modal */}
          {selectedImage && (
            <div
              className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
              onClick={() => setSelectedImage(null)}
            >
                <div className="relative">
                    <img
                      src={selectedImage}
                      alt="preview"
                      className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-lg"
                    />
                    <button
                      className="absolute top-2 right-2 bg-white/80 hover:bg-white text-black px-3 py-1 rounded-lg font-bold"
                      onClick={(e) => {
                          e.stopPropagation();
                          setSelectedImage(null);
                      }}
                    >
                        ✕
                    </button>
                </div>
            </div>
          )}
      </div>
    );
}
