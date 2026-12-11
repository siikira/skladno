import { ReportDocuments } from './information'
import Link from 'next/link'
import { Header, Footer } from '../ui/site'

const img = "/figma/580d2c437d4d4ec6.svg";
const img3 = "/figma/032a56c9a0d00071.png";
const img4 = "/figma/5290b84831ff8599.png";
const imgClock = "/figma/a4005f0dcdeee1b8.svg";
const img1 = "/figma/8f267ee9fb60bc40.svg";
const imgHeart = "/figma/db2549be9bb1b482.svg";
const imgDocument = "/figma/4c21b0a473ac5424.svg";
const imgHome = "/figma/4cc55af46e2f8518.svg";
const imgMegaphone = "/figma/559f5bc60fd31033.svg";
const imgIconArrowRight = "/figma/788995a81dc2a296.svg";
const imgInfo = "/figma/500d0b55be90106b.svg";

function Component1({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[var(--surface-blue,#dbedf8)] h-[8px] overflow-clip relative rounded-[4px] w-[400px]"} data-node-id="54626:122" data-name="Прогресс-бар">
      <div className="absolute bg-[var(--primary-default,#002d46)] h-[8px] left-0 rounded-[4px] top-0 w-[100px]" data-node-id="54626:123" data-name="Заполнение" />
    </div>
  );
}

type Component2Props = {
  className?: string;
  propValue?: string;
  propValue1?: "Голубой" | "Синий" | "Серый";
};

function Component2({ className, propValue = "Бейдж", propValue1 = "Голубой" }: Component2Props) {
  const is = propValue1 === "Синий";
  const is1 = propValue1 === "Серый";
  return (
    <div className={className || `${String.raw`content-stretch flex h-[28px] items-center px-[10px] relative rounded-[var(--radius-s,8px)] `}${is1 ? String.raw`bg-[var(--surface-disabled,#e6edf2)]` : is ? String.raw`bg-[var(--primary-default,#002d46)]` : String.raw`bg-[var(--surface-blue,#dbedf8)]`}`} id={is1 ? "node-54626_60" : is ? "node-54626_58" : "node-54626_56"}>
      {propValue1 === "Голубой" && (
        <p className="font-semibold leading-[1.4] not-italic relative shrink-0 text-[13px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54626:57">
          {propValue}
        </p>
      )}
      {is && (
        <p className="font-semibold leading-[1.4] not-italic relative shrink-0 text-[13px] text-[color:var(--text-on-primary,white)] whitespace-nowrap" data-node-id="54626:59">
          {propValue}
        </p>
      )}
      {is1 && (
        <p className="font-semibold leading-[1.4] not-italic relative shrink-0 text-[13px] text-[color:var(--text-secondary,#4f6672)] whitespace-nowrap" data-node-id="54626:61">
          {propValue}
        </p>
      )}
    </div>
  );
}

type Component3Props = {
  className?: string;
  propValue?: string;
  propValue1?: string;
  propValue2?: string;
};

function Component3({ className, propValue = "Собрано", propValue1 = "1 500 ₽", propValue2 = "25% от цели" }: Component3Props) {
  return (
    <div className={className || "bg-[var(--surface-white,white)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[6px] items-start not-italic px-[24px] py-[20px] relative rounded-[var(--radius-xl,16px)] w-[240px] whitespace-nowrap"} data-node-id="54629:407" data-name="Показатель">
      <p className="font-normal leading-[1.45] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54629:408">
        {propValue}
      </p>
      <p className="font-semibold leading-[1.15] relative shrink-0 text-[22px] text-[color:var(--text-primary,#002d46)] tracking-[-0.066px]" data-node-id="54629:409">
        {propValue1}
      </p>
      <p className="font-normal leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54629:410">
        {propValue2}
      </p>
    </div>
  );
}

export default function Component30() {
  return (
    <div className="bg-[var(--surface-page,#f3f7fa)] content-stretch flex flex-col gap-[24px] items-start p-[24px] relative w-full figma-page" data-node-id="54666:3289" data-name="30 · Отчёты">
      <Header />
      <div className="bg-[var(--surface-white,white)] content-stretch flex gap-[59.84px] items-center overflow-clip px-[55.84px] py-[64px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54666:3327" data-name="Вступление">
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[721.92px]" data-node-id="54666:3328" data-name="Колонка">
          <div className="content-stretch flex font-normal gap-[8px] items-start not-italic overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="54666:3329" data-name="Хлебные крошки">
            <Link href="/" className="block cursor-pointer leading-[0] relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="54666:3330">
              <span className="leading-[1.45]">Главная</span>
            </Link>
            <p className="leading-[1.45] relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="54666:3331">
              /
            </p>
            <Link href="/reports" className="leading-[1.45] relative shrink-0 text-[color:var(--text-primary,#002d46)]" data-node-id="54666:3332">
              Отчёты
            </Link>
          </div>
          <h1 className="font-semibold leading-[1.08] not-italic relative shrink-0 text-[56px] text-[color:var(--text-primary,#002d46)] tracking-[-1.12px] whitespace-nowrap" data-node-id="54666:3333">
            Отчёты
          </h1>
          <p className="font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[18px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54666:3334">
            Сколько собрано через «Складно», на что направлены средства и официальная отчётность Нижегородского женского кризисного центра.
          </p>
          <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="54666:3335" data-name="Обновление">
            <div className="relative shrink-0 size-[16px]" data-node-id="54666:3336" data-name="Иконка clock">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
            </div>
            <p className="font-normal leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)] whitespace-nowrap" data-node-id="54666:3339">
              Данные обновляются ежемесячно · последнее обновление 05.11.2026
            </p>
          </div>
        </div>
        <div className="bg-[var(--primary-default,#002d46)] content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[32px] relative rounded-[20px] shrink-0 w-[498.56px]" data-node-id="54666:3340" data-name="Итог года">
          <div className="relative shrink-0 size-[48px]" data-node-id="54666:3341" data-name="Знак «о»">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
          </div>
          <p className="font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--text-on-primary,white)] w-[min-content]" data-node-id="54666:3344">
            Передано в НЖКЦ через «Складно» в 2026 году
          </p>
          <p className="font-semibold leading-[1.08] not-italic relative shrink-0 text-[56px] text-[color:var(--text-on-primary,white)] tracking-[-1.12px] whitespace-nowrap" data-node-id="54666:3345">
            108 650 ₽
          </p>
          <p className="font-normal leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--text-on-primary,white)] whitespace-nowrap" data-node-id="54666:3346">
            100% собранных средств
          </p>
        </div>
      </div>
      <div className="bg-[var(--surface-white,white)] content-stretch flex gap-[24px] items-start overflow-clip px-[55.84px] py-[56px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54666:3347" data-name="Показатели">
        <Component3 className="bg-[var(--surface-white,white)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[6px] items-start not-italic px-[24px] py-[20px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-[302.08px] whitespace-nowrap" propValue="Собрано через платформу" propValue1="108 650 ₽" propValue2="за 2026 год" />
        <Component3 className="bg-[var(--surface-white,white)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[6px] items-start not-italic px-[24px] py-[20px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-[302.08px] whitespace-nowrap" propValue="Личных сборов" propValue1="7" propValue2="5 идут, 2 завершены" />
        <Component3 className="bg-[var(--surface-white,white)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[6px] items-start not-italic px-[24px] py-[20px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-[302.08px] whitespace-nowrap" propValue="Пожертвований" propValue1="175" propValue2="от близких и друзей" />
        <Component3 className="bg-[var(--surface-white,white)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[6px] items-start not-italic px-[24px] py-[20px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-[302.08px] whitespace-nowrap" propValue="Средний вклад" propValue1="621 ₽" propValue2="108 650 ₽ / 175" />
      </div>
      <div className="bg-[var(--surface-white,white)] content-stretch flex gap-[59.84px] items-start overflow-clip px-[55.84px] py-[56px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54666:3364" data-name="Распределение средств">
        <div className="content-stretch flex flex-col gap-[20px] items-start not-italic overflow-clip relative shrink-0 w-[498.56px]" data-node-id="54666:3365" data-name="Колонка">
          <p className="font-semibold leading-[1.15] relative shrink-0 text-[36px] text-[color:var(--text-primary,#002d46)] tracking-[-0.36px] w-full" data-node-id="54666:3366">
            На что направлены средства
          </p>
          <p className="font-normal leading-[1.55] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#4f6672)] w-full" data-node-id="54666:3367">
            Средства распределяются между программами центра по решению НЖКЦ. Распределение — по данным центра за 2026 год.
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[721.92px]" data-node-id="54666:3368" data-name="Колонка">
          <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0 w-full" data-node-id="54666:3369" data-name="Психологическая помощь">
            <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-start overflow-clip p-[10px] relative rounded-[10px] shrink-0" data-node-id="54666:3370" data-name="Иконка">
              <div className="relative shrink-0 size-[22px]" data-node-id="54666:3371" data-name="Иконка heart">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHeart} />
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="54666:3373" data-name="Данные">
              <div className="content-stretch flex items-start justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="54666:3374" data-name="Подписи">
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="54666:3375" data-name="Название">
                  <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)]" data-node-id="54666:3376">
                    Психологическая помощь
                  </p>
                  <p className="font-normal leading-[1.45] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54666:3377">
                    43 460 ₽
                  </p>
                </div>
                <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)]" data-node-id="54666:3378">
                  40%
                </p>
              </div>
              <Component1 className="bg-[var(--surface-blue,#dbedf8)] h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-full" />
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0 w-full" data-node-id="54666:3381" data-name="Юридическая помощь">
            <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-start overflow-clip p-[10px] relative rounded-[10px] shrink-0" data-node-id="54666:3382" data-name="Иконка">
              <div className="relative shrink-0 size-[22px]" data-node-id="54666:3383" data-name="Иконка document">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDocument} />
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="54666:3386" data-name="Данные">
              <div className="content-stretch flex items-start justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="54666:3387" data-name="Подписи">
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="54666:3388" data-name="Название">
                  <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)]" data-node-id="54666:3389">
                    Юридическая помощь
                  </p>
                  <p className="font-normal leading-[1.45] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54666:3390">
                    27 162 ₽
                  </p>
                </div>
                <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)]" data-node-id="54666:3391">
                  25%
                </p>
              </div>
              <Component1 className="bg-[var(--surface-blue,#dbedf8)] h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-full" />
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0 w-full" data-node-id="54666:3394" data-name="Безопасная квартира">
            <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-start overflow-clip p-[10px] relative rounded-[10px] shrink-0" data-node-id="54666:3395" data-name="Иконка">
              <div className="relative shrink-0 size-[22px]" data-node-id="54666:3396" data-name="Иконка home">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="54666:3398" data-name="Данные">
              <div className="content-stretch flex items-start justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="54666:3399" data-name="Подписи">
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="54666:3400" data-name="Название">
                  <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)]" data-node-id="54666:3401">
                    Безопасная квартира
                  </p>
                  <p className="font-normal leading-[1.45] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54666:3402">
                    21 730 ₽
                  </p>
                </div>
                <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)]" data-node-id="54666:3403">
                  20%
                </p>
              </div>
              <Component1 className="bg-[var(--surface-blue,#dbedf8)] h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-full" />
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0 w-full" data-node-id="54666:3406" data-name="Просветительские программы">
            <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-start overflow-clip p-[10px] relative rounded-[10px] shrink-0" data-node-id="54666:3407" data-name="Иконка">
              <div className="relative shrink-0 size-[22px]" data-node-id="54666:3408" data-name="Иконка megaphone">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMegaphone} />
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="54666:3410" data-name="Данные">
              <div className="content-stretch flex items-start justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="54666:3411" data-name="Подписи">
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="54666:3412" data-name="Название">
                  <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)]" data-node-id="54666:3413">
                    Просветительские программы
                  </p>
                  <p className="font-normal leading-[1.45] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54666:3414">
                    16 298 ₽
                  </p>
                </div>
                <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)]" data-node-id="54666:3415">
                  15%
                </p>
              </div>
              <Component1 className="bg-[var(--surface-blue,#dbedf8)] h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-full" />
            </div>
          </div>
        </div>
      </div>
      <ReportDocuments />
      <div className="bg-[var(--surface-white,white)] content-stretch flex flex-col gap-[24px] items-start overflow-clip px-[55.84px] py-[56px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54666:3527" data-name="Итоги сборов">
        <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="54666:3528" data-name="Заголовок">
          <div className="content-stretch flex flex-col gap-[8px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="54666:3529" data-name="Текст">
            <p className="font-semibold leading-[1.15] relative shrink-0 text-[36px] text-[color:var(--text-primary,#002d46)] tracking-[-0.36px]" data-node-id="54666:3530">
              Итоги завершённых сборов
            </p>
            <p className="font-normal leading-[1.55] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54666:3531">
              У каждого завершённого сбора есть итоговая страница с благодарностью организатора
            </p>
          </div>
          <Link href="/sbory" className="content-stretch cursor-pointer flex gap-[10px] h-[48px] items-center justify-center px-[8px] relative rounded-[var(--radius-m,10px)] shrink-0" data-node-id="54666:3532" data-name="Кнопка · Все сборы">
            <p className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)] text-left whitespace-nowrap" data-node-id="I54666:3532;54626:33">
              Все сборы
            </p>
            <div className="relative shrink-0 size-[20px]" data-node-id="I54666:3532;54626:34" data-name="Icon/arrow-right">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrowRight} />
            </div>
          </Link>
        </div>
        <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="54666:3539" data-name="Карточки">
          <div className="bg-[var(--surface-subtle,#f7fafc)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--radius-xl,16px)] shrink-0 w-[410.773px]" data-node-id="54666:3540" data-name="Карточка сбора">
            <div className="content-stretch flex flex-col items-start overflow-clip pt-[12px] px-[12px] relative shrink-0 w-full" data-node-id="I54666:3540;54629:69" data-name="Обложка-обёртка">
              <div className="h-[216.43px] opacity-60 relative rounded-[var(--radius-l,12px)] shrink-0 w-full" data-node-id="I54666:3540;54629:70" data-name="Обложка">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--radius-l,12px)] size-full" src={img3} />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] h-[358.62px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative shrink-0 w-full" data-node-id="I54666:3540;54629:73" data-name="Содержимое">
              <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="I54666:3540;54629:74" data-name="Метки">
                <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex h-[28px] items-center px-[10px] relative rounded-[var(--radius-s,8px)] shrink-0" data-node-id="I54666:3540;54629:75" data-name="Повод">
                  <p className="font-semibold leading-[1.4] not-italic relative shrink-0 text-[13px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="I54666:3540;54629:75;54626:57">
                    Праздник
                  </p>
                </div>
                <Component2 className="bg-[var(--surface-disabled,#e6edf2)] content-stretch flex h-[28px] items-center px-[10px] relative rounded-[var(--radius-s,8px)] shrink-0" propValue="Завершён 10.01.2026" propValue1="Серый" />
              </div>
              <p className="font-semibold h-[47px] leading-[1.3] min-w-full not-italic overflow-hidden relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] text-ellipsis w-[min-content] whitespace-nowrap" data-node-id="I54666:3540;54629:79">
                Новогодний сбор друзей
              </p>
              <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="I54666:3540;54629:80" data-name="Организатор">
                <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-center justify-center relative rounded-[20px] shrink-0 size-[32px]" data-node-id="I54666:3540;54629:81" data-name="Аватар">
                  <p className="font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="I54666:3540;54629:81;54626:121">
                    МИ
                  </p>
                </div>
                <p className="font-normal leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="I54666:3540;54629:83">
                  Мария Иванова
                </p>
              </div>
              <div className="border-[var(--border-subtle,#e3eaef)] border-solid border-t content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[16px] relative shrink-0 w-full" data-node-id="I54666:3540;54629:84" data-name="Прогресс сбора">
                <div className="content-stretch flex items-end justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="I54666:3540;54629:85" data-name="Суммы">
                  <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="I54666:3540;54629:86" data-name="Собрано">
                    <p className="font-normal leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="I54666:3540;54629:87">
                      Собрано
                    </p>
                    <p className="font-semibold leading-[1.15] relative shrink-0 text-[22px] text-[color:var(--text-primary,#002d46)] tracking-[-0.066px]" data-node-id="I54666:3540;54629:88">
                      25 000 ₽
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2px] items-end overflow-clip relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="I54666:3540;54629:89" data-name="Цель">
                    <p className="font-normal leading-[1.45] relative shrink-0 text-[13px]" data-node-id="I54666:3540;54629:90">
                      Цель
                    </p>
                    <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px]" data-node-id="I54666:3540;54629:91">
                      25 000 ₽
                    </p>
                  </div>
                </div>
                <Component1 className="bg-[var(--surface-blue,#dbedf8)] h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-full" />
                <div className="content-stretch flex items-start justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 text-[14px] w-full whitespace-nowrap" data-node-id="I54666:3540;54629:94" data-name="Мета">
                  <p className="font-semibold relative shrink-0 text-[color:var(--text-primary,#002d46)]" data-node-id="I54666:3540;54629:95">
                    100%
                  </p>
                  <p className="font-normal relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="I54666:3540;54629:96">
                    38 пожертвований
                  </p>
                </div>
              </div>
              <div className="bg-[var(--surface-white,white)] border-[1.5px] border-[var(--primary-default,#002d46)] border-solid content-stretch flex gap-[10px] h-[48px] items-center justify-center px-[24px] relative rounded-[var(--radius-m,10px)] shrink-0 w-full" data-node-id="I54666:3540;54629:97" data-name="Кнопка">
                <p className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="I54666:3540;54629:97;54626:21">
                  Посмотреть итоги
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--surface-subtle,#f7fafc)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--radius-xl,16px)] shrink-0 w-[410.773px]" data-node-id="54666:3602" data-name="Карточка сбора">
            <div className="content-stretch flex flex-col items-start overflow-clip pt-[12px] px-[12px] relative shrink-0 w-full" data-node-id="I54666:3602;54629:69" data-name="Обложка-обёртка">
              <div className="h-[216.43px] opacity-60 relative rounded-[var(--radius-l,12px)] shrink-0 w-full" data-node-id="I54666:3602;54629:70" data-name="Обложка">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--radius-l,12px)] size-full" src={img4} />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] h-[358.62px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative shrink-0 w-full" data-node-id="I54666:3602;54629:73" data-name="Содержимое">
              <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="I54666:3602;54629:74" data-name="Метки">
                <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex h-[28px] items-center px-[10px] relative rounded-[var(--radius-s,8px)] shrink-0" data-node-id="I54666:3602;54629:75" data-name="Повод">
                  <p className="font-semibold leading-[1.4] not-italic relative shrink-0 text-[13px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="I54666:3602;54629:75;54626:57">
                    Праздник
                  </p>
                </div>
                <div className="bg-[var(--surface-disabled,#e6edf2)] content-stretch flex h-[28px] items-center px-[10px] relative rounded-[var(--radius-s,8px)] shrink-0" data-node-id="I54666:3602;54629:77" data-name="Статус">
                  <p className="font-semibold leading-[1.4] not-italic relative shrink-0 text-[13px] text-[color:var(--text-secondary,#4f6672)] whitespace-nowrap" data-node-id="I54666:3602;54629:77;54626:61">
                    Завершён 08.03.2026
                  </p>
                </div>
              </div>
              <p className="font-semibold h-[47px] leading-[1.3] min-w-full not-italic overflow-hidden relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] text-ellipsis w-[min-content] whitespace-nowrap" data-node-id="I54666:3602;54629:79">
                Весенний сбор к 8 Марта
              </p>
              <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="I54666:3602;54629:80" data-name="Организатор">
                <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-center justify-center relative rounded-[20px] shrink-0 size-[32px]" data-node-id="I54666:3602;54629:81" data-name="Аватар">
                  <p className="font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="I54666:3602;54629:81;54626:121">
                    АС
                  </p>
                </div>
                <p className="font-normal leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="I54666:3602;54629:83">
                  Анна Солдатова
                </p>
              </div>
              <div className="border-[var(--border-subtle,#e3eaef)] border-solid border-t content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[16px] relative shrink-0 w-full" data-node-id="I54666:3602;54629:84" data-name="Прогресс сбора">
                <div className="content-stretch flex items-end justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="I54666:3602;54629:85" data-name="Суммы">
                  <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="I54666:3602;54629:86" data-name="Собрано">
                    <p className="font-normal leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="I54666:3602;54629:87">
                      Собрано
                    </p>
                    <p className="font-semibold leading-[1.15] relative shrink-0 text-[22px] text-[color:var(--text-primary,#002d46)] tracking-[-0.066px]" data-node-id="I54666:3602;54629:88">
                      10 000 ₽
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2px] items-end overflow-clip relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="I54666:3602;54629:89" data-name="Цель">
                    <p className="font-normal leading-[1.45] relative shrink-0 text-[13px]" data-node-id="I54666:3602;54629:90">
                      Цель
                    </p>
                    <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px]" data-node-id="I54666:3602;54629:91">
                      10 000 ₽
                    </p>
                  </div>
                </div>
                <Component1 className="bg-[var(--surface-blue,#dbedf8)] h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-full" />
                <div className="content-stretch flex items-start justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 text-[14px] w-full whitespace-nowrap" data-node-id="I54666:3602;54629:94" data-name="Мета">
                  <p className="font-semibold relative shrink-0 text-[color:var(--text-primary,#002d46)]" data-node-id="I54666:3602;54629:95">
                    100%
                  </p>
                  <p className="font-normal relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="I54666:3602;54629:96">
                    27 пожертвований
                  </p>
                </div>
              </div>
              <div className="bg-[var(--surface-white,white)] border-[1.5px] border-[var(--primary-default,#002d46)] border-solid content-stretch flex gap-[10px] h-[48px] items-center justify-center px-[24px] relative rounded-[var(--radius-m,10px)] shrink-0 w-full" data-node-id="I54666:3602;54629:97" data-name="Кнопка">
                <p className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="I54666:3602;54629:97;54626:21">
                  Посмотреть итоги
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--surface-subtle,#f7fafc)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[10px] h-[589px] items-start overflow-clip p-[28px] relative rounded-[16px] shrink-0 w-[410.773px]" data-node-id="54666:3640" data-name="Как мы считаем">
            <div className="relative shrink-0 size-[24px]" data-node-id="54666:3642" data-name="Иконка info">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInfo} />
            </div>
            <p className="font-semibold leading-[1.3] not-italic relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54666:3645">
              Как мы считаем
            </p>
            <p className="font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54666:3641">
              Суммы учитываются после зачисления платежа. Пожертвования поступают на счёт НЖКЦ; организаторы сборов средства не получают.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
