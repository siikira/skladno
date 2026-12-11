import { Faq } from './information'
import Link from 'next/link'
import { Header, Footer } from '../ui/site'

const img = "/figma/580d2c437d4d4ec6.svg";
const img1 = "/figma/2ab82bbb43fcc03f.svg";
const imgChart = "/figma/4863bcda3e7dba53.svg";
const imgHeart = "/figma/ce6d193344ebe52f.svg";
const imgShield = "/figma/261044614c33e64e.svg";
const imgSparkle = "/figma/d20302bc3af935d6.svg";

function Component({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[40px]"} data-node-id="54625:139" data-name="Знак «о»">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
    </div>
  );
}

type Component1Props = {
  className?: string;
  propValue?: string;
  propValue1?: "Голубой";
};

function Component1({ className, propValue = "Бейдж", propValue1 = "Голубой" }: Component1Props) {
  return (
    <div className={className || "bg-[var(--surface-blue,#dbedf8)] content-stretch flex h-[28px] items-center px-[10px] relative rounded-[var(--radius-s,8px)]"} data-node-id="54626:56">
      <p className="font-semibold leading-[1.4] not-italic relative shrink-0 text-[13px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54626:57">
        {propValue}
      </p>
    </div>
  );
}

export default function Component29() {
  return (
    <div className="bg-[var(--surface-page,#f3f7fa)] content-stretch flex flex-col gap-[24px] items-start p-[24px] relative w-full figma-page" data-node-id="54665:3152" data-name="29 · О проекте">
      <Header />
      <div className="bg-[var(--surface-white,white)] content-stretch flex gap-[59.84px] items-center overflow-clip px-[55.84px] py-[64px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54665:3190" data-name="Вступление">
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[721.92px]" data-node-id="54665:3191" data-name="Колонка">
          <div className="content-stretch flex font-normal gap-[8px] items-start not-italic overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="54665:3192" data-name="Хлебные крошки">
            <Link href="/" className="block cursor-pointer leading-[0] relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="54665:3193">
              <span className="leading-[1.45]">Главная</span>
            </Link>
            <p className="leading-[1.45] relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="54665:3194">
              /
            </p>
            <Link href="/about" className="leading-[1.45] relative shrink-0 text-[color:var(--text-primary,#002d46)]" data-node-id="54665:3195">
              О проекте
            </Link>
          </div>
          <h1 className="font-semibold leading-[1.08] min-w-full not-italic relative shrink-0 text-[56px] text-[color:var(--text-primary,#002d46)] tracking-[-1.12px] w-[min-content]" data-node-id="54665:3196">
            О проекте «Складно»
          </h1>
          <p className="font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[18px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54665:3197">
            «Складно» — это когда отдельные вклады складываются в большое общее дело. Платформа помогает любому человеку превратить личный повод — день рождения, свадьбу, забег — в сбор в пользу Нижегородского женского кризисного центра.
          </p>
          <div className="content-stretch cursor-pointer flex gap-[16px] items-start overflow-clip relative shrink-0" data-node-id="54665:3198" data-name="Кнопки">
            <Link href="/create" className="bg-[var(--primary-default,#002d46)] content-stretch flex gap-[10px] h-[48px] items-center justify-center px-[24px] relative rounded-[var(--radius-m,10px)] shrink-0" data-node-id="54665:3199" data-name="Кнопка · Создать сбор">
              <div className="relative shrink-0 size-[20px]" data-node-id="I54665:3199;54626:7" data-name="Иконка слева">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
              </div>
              <p className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-on-primary,white)] text-left whitespace-nowrap" data-node-id="I54665:3199;54626:9">
                Создать сбор
              </p>
            </Link>
            <Link href="/sbory" className="bg-[var(--surface-white,white)] border-[1.5px] border-[var(--primary-default,#002d46)] border-solid content-stretch flex gap-[10px] h-[48px] items-center justify-center px-[24px] relative rounded-[var(--radius-m,10px)] shrink-0" data-node-id="54665:3208" data-name="Кнопка · Посмотреть сборы">
              <p className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)] text-left whitespace-nowrap" data-node-id="I54665:3208;54626:21">
                Посмотреть сборы
              </p>
            </Link>
          </div>
        </div>
        <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex h-[360px] items-center justify-center overflow-clip relative rounded-[24px] shrink-0 w-[498.56px]" data-node-id="54665:3216" data-name="Знак">
          <Component className="relative shrink-0 size-[200px]" />
        </div>
      </div>
      <div className="bg-[var(--surface-white,white)] content-stretch flex gap-[59.84px] items-start overflow-clip px-[55.84px] py-[56px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54665:3220" data-name="Зачем платформа">
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[498.56px]" data-node-id="54665:3221" data-name="Колонка">
          <Component1 className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex h-[28px] items-center px-[10px] relative rounded-[var(--radius-s,8px)] shrink-0" propValue="Зачем" />
          <p className="font-semibold leading-[1.25] min-w-full not-italic relative shrink-0 text-[24px] text-[color:var(--text-primary,#002d46)] tracking-[-0.12px] w-[min-content]" data-node-id="54665:3222">
            НЖКЦ развивает частные пожертвования, но удобного инструмента для личных сборов не было
          </p>
        </div>
        <div className="content-stretch flex flex-col font-normal gap-[20px] items-start leading-[1.55] not-italic overflow-clip relative shrink-0 text-[16px] text-[color:var(--text-primary,#002d46)] w-[721.92px]" data-node-id="54665:3225" data-name="Колонка">
          <p className="relative shrink-0 w-full" data-node-id="54665:3226">
            Сторонники центра готовы помогать через свои праздники и события, но запуск сбора требует времени: нужно придумать текст, оформить страницу, объяснить близким, кому идут деньги.
          </p>
          <p className="relative shrink-0 w-full" data-node-id="54665:3227">
            «Складно» берёт эту работу на себя: пошаговая форма, конструктор истории, понятная страница сбора и безопасная оплата. Организатору остаётся только поделиться ссылкой.
          </p>
        </div>
      </div>
      <div className="bg-[var(--surface-white,white)] content-stretch flex flex-col gap-[32px] items-start overflow-clip px-[55.84px] py-[56px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54665:3228" data-name="Принципы">
        <p className="font-semibold leading-[1.15] not-italic relative shrink-0 text-[36px] text-[color:var(--text-primary,#002d46)] tracking-[-0.36px] whitespace-nowrap" data-node-id="54665:3229">
          Наши принципы
        </p>
        <div className="content-start flex flex-wrap gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="54665:3230" data-name="Карточки">
          <div className="bg-[var(--surface-subtle,#f7fafc)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[28px] relative rounded-[16px] shrink-0 w-[628.16px]" data-node-id="54665:3231" data-name="Прозрачность">
            <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-start overflow-clip p-[12px] relative rounded-[12px] shrink-0" data-node-id="54665:3232" data-name="Иконка">
              <div className="relative shrink-0 size-[26px]" data-node-id="54665:3233" data-name="Иконка chart">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChart} />
              </div>
            </div>
            <p className="font-semibold leading-[1.3] not-italic relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54665:3236">
              Прозрачность
            </p>
            <p className="font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54665:3235">
              Каждый сбор показывает собранную сумму, цель и список поддержавших. Отчёты о расходовании средств публикуются открыто.
            </p>
          </div>
          <div className="bg-[var(--surface-subtle,#f7fafc)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[28px] relative rounded-[16px] shrink-0 w-[628.16px]" data-node-id="54665:3237" data-name="Деликатность">
            <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-start overflow-clip p-[12px] relative rounded-[12px] shrink-0" data-node-id="54665:3238" data-name="Иконка">
              <div className="relative shrink-0 size-[26px]" data-node-id="54665:3239" data-name="Иконка heart">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHeart} />
              </div>
            </div>
            <p className="font-semibold leading-[1.3] not-italic relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54665:3242">
              Деликатность
            </p>
            <p className="font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54665:3241">
              Мы не используем истории подопечных центра. Донор сам решает, показывать ли своё имя.
            </p>
          </div>
          <div className="bg-[var(--surface-subtle,#f7fafc)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[28px] relative rounded-[16px] shrink-0 w-[628.16px]" data-node-id="54665:3243" data-name="Безопасность">
            <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-start overflow-clip p-[12px] relative rounded-[12px] shrink-0" data-node-id="54665:3244" data-name="Иконка">
              <div className="relative shrink-0 size-[26px]" data-node-id="54665:3245" data-name="Иконка shield">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShield} />
              </div>
            </div>
            <p className="font-semibold leading-[1.3] not-italic relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54665:3249">
              Безопасность
            </p>
            <p className="font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54665:3248">
              Оплата проходит на странице ЮKassa — данные банковских карт не попадают на платформу.
            </p>
          </div>
          <div className="bg-[var(--surface-subtle,#f7fafc)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[28px] relative rounded-[16px] shrink-0 w-[628.16px]" data-node-id="54665:3250" data-name="Простота">
            <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-start overflow-clip p-[12px] relative rounded-[12px] shrink-0" data-node-id="54665:3251" data-name="Иконка">
              <div className="relative shrink-0 size-[26px]" data-node-id="54665:3252" data-name="Иконка sparkle">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSparkle} />
              </div>
            </div>
            <p className="font-semibold leading-[1.3] not-italic relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54665:3255">
              Простота
            </p>
            <p className="font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54665:3254">
              Сбор создаётся за 4 шага, а автоматическая проверка обычно занимает не более 5 минут.
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[var(--surface-white,white)] content-stretch flex flex-col gap-[32px] items-start overflow-clip px-[55.84px] py-[56px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54665:3256" data-name="Как это работает">
        <p className="font-semibold leading-[1.15] not-italic relative shrink-0 text-[36px] text-[color:var(--text-primary,#002d46)] tracking-[-0.36px] whitespace-nowrap" data-node-id="54665:3257">
          Как это работает
        </p>
        <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="54665:3258" data-name="Шаги">
          <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-[302.08px]" data-node-id="54665:3259" data-name="Шаг 1">
            <div className="bg-[var(--primary-default,#002d46)] content-stretch flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="54665:3260" data-name="Номер">
              <p className="font-semibold leading-[1.4] not-italic relative shrink-0 text-[15px] text-[color:var(--text-on-primary,white)] whitespace-nowrap" data-node-id="54665:3261">
                1
              </p>
            </div>
            <p className="font-semibold leading-[1.3] not-italic relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54665:3263">
              Создайте сбор
            </p>
            <p className="font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54665:3262">
              Выберите повод, расскажите историю и оформите страницу — это займёт около 10 минут.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[10px] h-[143px] items-start overflow-clip relative shrink-0 w-[302.08px]" data-node-id="54665:3264" data-name="Шаг 2">
            <div className="bg-[var(--primary-default,#002d46)] content-stretch flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="54665:3265" data-name="Номер">
              <p className="font-semibold leading-[1.4] not-italic relative shrink-0 text-[15px] text-[color:var(--text-on-primary,white)] whitespace-nowrap" data-node-id="54665:3266">
                2
              </p>
            </div>
            <p className="font-semibold leading-[1.3] not-italic relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54665:3268">
              Пройдите проверку
            </p>
            <p className="font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54665:3267">
              Автоматическая проверка текста и изображений — обычно не более 5 минут.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-[302.08px]" data-node-id="54665:3269" data-name="Шаг 3">
            <div className="bg-[var(--primary-default,#002d46)] content-stretch flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="54665:3270" data-name="Номер">
              <p className="font-semibold leading-[1.4] not-italic relative shrink-0 text-[15px] text-[color:var(--text-on-primary,white)] whitespace-nowrap" data-node-id="54665:3271">
                3
              </p>
            </div>
            <p className="font-semibold leading-[1.3] not-italic relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54665:3273">
              Поделитесь с близкими
            </p>
            <p className="font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54665:3272">
              Отправьте ссылку или карточку для соцсетей и следите за прогрессом в кабинете.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0 w-[302.08px]" data-node-id="54665:3274" data-name="Шаг 4">
            <div className="bg-[var(--primary-default,#002d46)] content-stretch flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-node-id="54665:3275" data-name="Номер">
              <p className="font-semibold leading-[1.4] not-italic relative shrink-0 text-[15px] text-[color:var(--text-on-primary,white)] whitespace-nowrap" data-node-id="54665:3276">
                4
              </p>
            </div>
            <p className="font-semibold leading-[1.3] not-italic relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54665:3278">
              Подведите итоги
            </p>
            <p className="font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54665:3277">
              Завершите сбор, поблагодарите участников — итоговая страница останется доступной.
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[var(--surface-white,white)] content-stretch flex gap-[59.84px] items-start overflow-clip px-[55.84px] py-[56px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54665:3279" data-name="Вопросы и ответы">
        <div className="content-stretch flex flex-col gap-[20px] items-start not-italic overflow-clip relative shrink-0 w-[386.88px]" data-node-id="54665:3280" data-name="Колонка">
          <p className="font-semibold leading-[1.15] relative shrink-0 text-[36px] text-[color:var(--text-primary,#002d46)] tracking-[-0.36px] whitespace-nowrap" data-node-id="54665:3282">
            Вопросы и ответы
          </p>
          <p className="font-normal leading-[1.55] min-w-full relative shrink-0 text-[16px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54665:3281">
            Не нашли ответ — напишите нам на странице «Контакты»
          </p>
        </div>
        <Faq />
      </div>
      <Footer />
    </div>
  );
}
