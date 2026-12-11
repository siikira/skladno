import { ContactForm } from './information'
import Link from 'next/link'
import { Header, Footer } from '../ui/site'

const img = "/figma/580d2c437d4d4ec6.svg";
const imgLink = "/figma/d6f35763e36d9517.svg";
const imgPhone = "/figma/06d1dcc6afdf0afa.svg";
const imgHeart = "/figma/44d07adaa685e8d6.svg";
const imgIconArrowRight = "/figma/bc0bc87c02fac670.svg";

function Component({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[40px]"} data-node-id="54625:139" data-name="Знак «о»">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
    </div>
  );
}

function Component1({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex items-center relative"} data-node-id="54625:140" data-name="Логотип">
      <p className="font-bold leading-[normal] not-italic relative shrink-0 text-[26px] text-[color:var(--text-primary,#002d46)] tracking-[-0.78px] whitespace-nowrap" data-node-id="54625:141">
        складн
      </p>
      <Component className="relative shrink-0 size-[20px]" />
    </div>
  );
}

export default function Component31() {
  return (
    <div className="bg-[var(--surface-page,#f3f7fa)] content-stretch flex flex-col gap-[24px] items-start p-[24px] relative w-full figma-page" data-node-id="54665:3310" data-name="31 · Контакты">
      <Header />
      <div className="bg-[var(--surface-white,white)] content-stretch flex gap-[59.84px] items-start overflow-clip px-[55.84px] py-[56px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54665:3348" data-name="Контакты">
        <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 w-[721.92px]" data-node-id="54665:3349" data-name="Колонка">
          <div className="content-stretch flex font-normal gap-[8px] items-start not-italic overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="54665:3350" data-name="Хлебные крошки">
            <Link href="/" className="block cursor-pointer leading-[0] relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="54665:3351">
              <span className="leading-[1.45]">Главная</span>
            </Link>
            <p className="leading-[1.45] relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="54665:3352">
              /
            </p>
            <Link href="/contacts" className="leading-[1.45] relative shrink-0 text-[color:var(--text-primary,#002d46)]" data-node-id="54665:3353">
              Контакты
            </Link>
          </div>
          <h1 className="font-semibold leading-[1.15] not-italic relative shrink-0 text-[36px] text-[color:var(--text-primary,#002d46)] tracking-[-0.36px] whitespace-nowrap" data-node-id="54665:3354">
            Контакты
          </h1>
          <p className="font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54665:3355">
            Ответим на вопросы о сборах, работе платформы и сотрудничестве. Обычно отвечаем в течение одного рабочего дня.
          </p>
          <ContactForm />
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-[498.56px]" data-node-id="54665:3401" data-name="Колонка">
          <div className="bg-[var(--surface-subtle,#f7fafc)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[28px] relative rounded-[16px] shrink-0 w-full" data-node-id="54665:3402" data-name="Платформа">
            <Component1 className="content-stretch cursor-pointer flex items-center relative shrink-0" />
            <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="54665:3408" data-name="INFO@CRISIS-CENTER.RU">
              <div className="relative shrink-0 size-[20px]" data-node-id="54665:3409" data-name="Иконка link">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLink} />
              </div>
              <Link href="mailto:info@crisis-center.ru" className="font-medium leading-[1.45] not-italic relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54665:3411">
                INFO@CRISIS-CENTER.RU
              </Link>
            </div>
            <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="54665:3412" data-name="+7 (920) 253-84-32">
              <div className="relative shrink-0 size-[20px]" data-node-id="54665:3413" data-name="Иконка phone">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPhone} />
              </div>
              <Link href="tel:+79202538432" className="font-medium leading-[1.45] not-italic relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54665:3416">
                +7 (920) 253-84-32
              </Link>
            </div>
          </div>
          <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[28px] relative rounded-[16px] shrink-0 w-full" data-node-id="54665:3417" data-name="Нужна помощь">
            <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="54665:3418" data-name="Заголовок">
              <div className="relative shrink-0 size-[24px]" data-node-id="54665:3419" data-name="Иконка heart">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHeart} />
              </div>
              <p className="font-semibold leading-[1.3] not-italic relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54665:3421">
                Нужна помощь?
              </p>
            </div>
            <p className="font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#002d46)] w-[min-content]" data-node-id="54665:3422">
              Если вы или ваши близкие оказались в трудной ситуации, обратитесь в Нижегородский женский кризисный центр напрямую — консультации конфиденциальны.
            </p>
            <a href="https://crisis-center.ru/" className="bg-[var(--primary-default,#002d46)] content-stretch flex gap-[10px] h-[48px] items-center justify-center px-[24px] relative rounded-[var(--radius-m,10px)] shrink-0 w-full" data-node-id="54665:3423" data-name="Кнопка · Перейти на сайт НЖКЦ">
              <p className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-on-primary,white)] whitespace-nowrap" data-node-id="I54665:3423;54626:9">
                Перейти на сайт НЖКЦ
              </p>
              <div className="relative shrink-0 size-[20px]" data-node-id="I54665:3423;54626:10" data-name="Icon/arrow-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrowRight} />
              </div>
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
