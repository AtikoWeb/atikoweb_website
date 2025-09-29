import { Button } from "@nextui-org/button";

const Refund = () => (
  <div className="bg-gray-100 min-h-screen px-4 sm:px-6 lg:px-8 py-10">
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
      {/* Левая колонка — Текст */}
      <div className="lg:w-1/2">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Политика возврата
        </h1>

        <p className="mb-4 text-gray-700">
          Для осуществления возврата необходимо заполнить «Заявление о возврате
          денежных средств» и прикрепить копию удостоверения личности.
        </p>

        <p className="mb-4 text-gray-700">
          Далее компания услугодатель (далее — ТОО «AtikoWeb») производит
          перерасчёт по системе понесённых затрат компании:
        </p>

        <ul className="list-disc list-inside mb-4 text-gray-700 space-y-1">
          <li>создание базы данных;</li>
          <li>заработная плата сотрудника интеграции;</li>
          <li>количество отработанного и оставшегося времени.</li>
        </ul>

        <Button
          className="text-lg font-medium"
          color="primary"
          size="lg"
          onPress={() => {
            window.open("/refund.docx", "_blank");
          }}
        >
          Скачать заявление
        </Button>
      </div>

      {/* Правая колонка — Картинка и кнопка */}
      <div className="lg:w-1/2 flex flex-col items-center justify-start">
        <img
          alt="Пример заявления о возврате"
          className="w-full rounded-xl shadow-md mb-6"
          src="/refund.png"
        />
      </div>
    </div>
  </div>
);

export default Refund;
