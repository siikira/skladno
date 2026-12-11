import Link from 'next/link'
import { Header, Footer } from '../ui/site'

const img = "/figma/580d2c437d4d4ec6.svg";
const img1 = "/figma/9e9c7b6507acffba.svg";
const img2 = "/figma/8e364909c2d4c4cc.png";
const img4 = "/figma/dbe2121c69a7aa23.png";
const img5 = "/figma/176d63bb2e1add55.png";
const img3 = "/figma/2ab82bbb43fcc03f.svg";
const imgHeart = "/figma/b6cd3dcf3003b2d9.svg";
const imgEdit = "/figma/640955d2de4c4d81.svg";
const imgShare = "/figma/37b75cfc13ebfdf8.svg";
const imgIconArrowRight = "/figma/788995a81dc2a296.svg";
const imgHeart1 = "/figma/db2549be9bb1b482.svg";
const imgDocument = "/figma/4c21b0a473ac5424.svg";
const imgHome = "/figma/4cc55af46e2f8518.svg";
const imgMegaphone = "/figma/559f5bc60fd31033.svg";
const imgIconArrowRight1 = "/figma/bc0bc87c02fac670.svg";
const img6 = "/figma/de2978d63f9f1e90.svg";
const img7 = "/figma/ad0b4fddf6b5f7f1.svg";

type Component2Props = {
  className?: string;
  propValue?: string;
  propValue1?: string;
  propValue2?: string;
};

function Component2({ className, propValue = "Собрано", propValue1 = "1 500 ₽", propValue2 = "25% от цели" }: Component2Props) {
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

type Component3Props = {
  className?: string;
  propValue?: string;
  propValue1?: "Голубой";
};

function Component3({ className, propValue = "Бейдж", propValue1 = "Голубой" }: Component3Props) {
  return (
    <div className={className || "bg-[var(--surface-blue,#dbedf8)] content-stretch flex h-[28px] items-center px-[10px] relative rounded-[var(--radius-s,8px)]"} data-node-id="54626:56">
      <p className="font-semibold leading-[1.4] not-italic relative shrink-0 text-[13px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54626:57">
        {propValue}
      </p>
    </div>
  );
}

function Component4({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[var(--surface-blue,#dbedf8)] h-[8px] overflow-clip relative rounded-[4px] w-[400px]"} data-node-id="54626:122" data-name="Прогресс-бар">
      <div className="absolute bg-[var(--primary-default,#002d46)] h-[8px] left-0 rounded-[4px] top-0 w-[100px]" data-node-id="54626:123" data-name="Заполнение" />
    </div>
  );
}

type Component5Props = {
  className?: string;
  propValue?: string;
  propValue1?: "Успех";
};

function Component5({ className, propValue = "Ссылка скопирована", propValue1 = "Успех" }: Component5Props) {
  return (
    <div className={className || "bg-[var(--primary-default,#002d46)] content-stretch flex gap-[12px] items-center px-[20px] py-[14px] relative rounded-[12px]"} data-node-id="54629:388">
      <div className="relative shrink-0 size-[20px]" data-node-id="54629:389" data-name="Иконка">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
      </div>
      <p className="font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--text-on-primary,white)] whitespace-nowrap" data-node-id="54629:391">
        {propValue}
      </p>
    </div>
  );
}

type Component6Props = {
  className?: string;
  propValue?: string;
};

function Component6({ className, propValue = "АС" }: Component6Props) {
  return (
    <div className={className || "bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-center justify-center relative rounded-[20px] size-[40px]"} data-node-id="54626:120" data-name="Аватар">
      <p className="font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54626:121">
        {propValue}
      </p>
    </div>
  );
}

type Component7Props = {
  className?: string;
  propValue?: "2";
};

function Component7({ className, propValue = "2" }: Component7Props) {
  return (
    <div className={className || "h-[360px] overflow-clip relative rounded-[var(--radius-l,12px)] w-[640px]"} data-node-id="54627:11">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--radius-l,12px)] size-full" src={img2} />
    </div>
  );
}

export default function Component28() {
  return (
    <div className="bg-[var(--surface-page,#f3f7fa)] content-stretch flex flex-col gap-[24px] items-start p-[24px] relative w-full figma-page" data-node-id="54664:2860" data-name="28 · Главная">
      <Header />
      <div className="bg-[var(--surface-white,white)] content-stretch flex gap-[59.84px] items-center overflow-clip px-[55.84px] py-[64px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54664:2877" data-name="Первый экран">
        <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 w-[610.24px]" data-node-id="54664:2899" data-name="Текст">
          <Component3 className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex h-[28px] items-center px-[10px] relative rounded-[var(--radius-s,8px)] shrink-0" propValue="Личные сборы в пользу НЖКЦ" />
          <h1 className="font-semibold leading-[1.08] min-w-full not-italic relative shrink-0 text-[56px] text-[color:var(--text-primary,#002d46)] tracking-[-1.12px] w-[min-content]" data-node-id="54664:2902">
            Объединяйте близких вокруг важного дела
          </h1>
          <p className="font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[18px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54664:2903">
            Создайте личный сбор в пользу Нижегородского женского кризисного центра и предложите близким присоединиться к помощи
          </p>
          <div className="content-stretch cursor-pointer flex gap-[16px] items-start overflow-clip relative shrink-0" data-node-id="54664:2904" data-name="Кнопки">
            <Link href="/create" className="bg-[var(--primary-default,#002d46)] content-stretch flex gap-[10px] h-[48px] items-center justify-center px-[24px] relative rounded-[var(--radius-m,10px)] shrink-0" data-node-id="54664:2905" data-name="Кнопка · Создать сбор">
              <div className="relative shrink-0 size-[20px]" data-node-id="I54664:2905;54626:7" data-name="Иконка слева">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={img3} />
              </div>
              <p className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-on-primary,white)] text-left whitespace-nowrap" data-node-id="I54664:2905;54626:9">
                Создать сбор
              </p>
            </Link>
            <Link href="/sbory" className="bg-[var(--surface-white,white)] border-[1.5px] border-[var(--primary-default,#002d46)] border-solid content-stretch flex gap-[10px] h-[48px] items-center justify-center px-[24px] relative rounded-[var(--radius-m,10px)] shrink-0" data-node-id="54664:2914" data-name="Кнопка · Посмотреть сборы">
              <p className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)] text-left whitespace-nowrap" data-node-id="I54664:2914;54626:21">
                Посмотреть сборы
              </p>
            </Link>
          </div>
          <div className="border-[var(--border-subtle,#e3eaef)] border-solid border-t content-stretch flex gap-[32px] items-start not-italic overflow-clip pt-[24px] relative shrink-0 w-full whitespace-nowrap" data-node-id="54664:2922" data-name="Цифры">
            <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="54664:2923" data-name="собрано через платформу">
              <p className="font-semibold leading-[1.15] relative shrink-0 text-[22px] text-[color:var(--text-primary,#002d46)] tracking-[-0.066px]" data-node-id="54664:2924">
                108 650 ₽
              </p>
              <p className="font-normal leading-[1.45] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54664:2925">
                собрано через платформу
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="54664:2926" data-name="личных сборов">
              <p className="font-semibold leading-[1.15] relative shrink-0 text-[22px] text-[color:var(--text-primary,#002d46)] tracking-[-0.066px]" data-node-id="54664:2927">
                7
              </p>
              <p className="font-normal leading-[1.45] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54664:2928">
                личных сборов
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="54664:2929" data-name="пожертвований">
              <p className="font-semibold leading-[1.15] relative shrink-0 text-[22px] text-[color:var(--text-primary,#002d46)] tracking-[-0.066px]" data-node-id="54664:2930">
                175
              </p>
              <p className="font-normal leading-[1.45] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54664:2931">
                пожертвований
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[var(--surface-blue,#dbedf8)] h-[520px] overflow-clip relative rounded-[24px] shrink-0 w-[610.24px]" data-node-id="54664:2932" data-name="Визуал">
          <Component7 className="absolute h-[394px] left-[-44.88px] rounded-[var(--radius-l,12px)] top-[63px] w-[700px]" />
          <div className="absolute bg-[var(--surface-white,white)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[10px] items-start left-[32px] overflow-clip p-[20px] rounded-[16px] shadow-[0px_16px_40px_0px_#001b2b1f] top-[314px]" data-node-id="54664:2956" data-name="Мини-карточка сбора">
            <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="54664:2957" data-name="Организатор">
              <Component6 className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-center justify-center relative rounded-[20px] shrink-0 size-[32px]" />
              <p className="font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54664:2960">
                Анна Солдатова
              </p>
            </div>
            <Link href="/sbor/moy-den-rozhdeniya" className="block cursor-pointer font-semibold leading-[0] not-italic relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)] w-[250px]" data-node-id="54664:2961">
              <p className="leading-[1.4]">Мой день рождения — помощь женщинам</p>
            </Link>
            <Component4 className="bg-[var(--surface-blue,#dbedf8)] h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[250px]" />
            <div className="content-stretch flex items-start justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 text-[14px] w-full whitespace-nowrap" data-node-id="54664:2964" data-name="Мета">
              <p className="font-semibold relative shrink-0 text-[color:var(--text-primary,#002d46)]" data-node-id="54664:2965">
                1 500 ₽ из 6 000 ₽
              </p>
              <p className="font-normal relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="54664:2966">
                25%
              </p>
            </div>
          </div>
          <Component5 className="absolute bg-[var(--primary-default,#002d46)] content-stretch flex gap-[12px] items-center left-[282.24px] px-[20px] py-[14px] rounded-[12px] top-[40px]" propValue="Света поддержала сбор · 500 ₽" />
        </div>
      </div>
      <div className="bg-[var(--surface-white,white)] content-stretch flex flex-col gap-[40px] items-start overflow-clip px-[55.84px] py-[56px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54664:2971" data-name="Как это работает">
        <div className="content-stretch flex flex-col gap-[10px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="54664:2972" data-name="Заголовок">
          <p className="font-semibold leading-[1.15] relative shrink-0 text-[36px] text-[color:var(--text-primary,#002d46)] tracking-[-0.36px]" data-node-id="54664:2973">
            Как это работает
          </p>
          <p className="font-normal leading-[1.55] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54664:2974">
            Три шага — и ваш личный повод становится помощью женщинам
          </p>
        </div>
        <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="54664:2975" data-name="Шаги">
          <div className="bg-[var(--surface-subtle,#f7fafc)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[28px] relative rounded-[16px] shrink-0 w-[410.773px]" data-node-id="54664:2976" data-name="Шаг 1">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="54664:2977" data-name="Верх">
              <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-start overflow-clip p-[12px] relative rounded-[12px] shrink-0" data-node-id="54664:2978" data-name="Иконка">
                <div className="relative shrink-0 size-[28px]" data-node-id="54664:2979" data-name="Иконка heart">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHeart} />
                </div>
              </div>
              <p className="font-semibold leading-[1.1] not-italic relative shrink-0 text-[28px] text-[color:var(--accent-grey,#8096a2)] tracking-[-0.14px] whitespace-nowrap" data-node-id="54664:2981">
                1
              </p>
            </div>
            <p className="font-semibold leading-[1.3] not-italic relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54664:2983">
              Выберите повод
            </p>
            <p className="font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54664:2982">
              День рождения, свадьба, забег или память о близком — любой повод подходит.
            </p>
          </div>
          <div className="bg-[var(--surface-subtle,#f7fafc)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[28px] relative rounded-[16px] shrink-0 w-[410.773px]" data-node-id="54664:2984" data-name="Шаг 2">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="54664:2985" data-name="Верх">
              <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-start overflow-clip p-[12px] relative rounded-[12px] shrink-0" data-node-id="54664:2986" data-name="Иконка">
                <div className="relative shrink-0 size-[28px]" data-node-id="54664:2987" data-name="Иконка edit">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEdit} />
                </div>
              </div>
              <p className="font-semibold leading-[1.1] not-italic relative shrink-0 text-[28px] text-[color:var(--accent-grey,#8096a2)] tracking-[-0.14px] whitespace-nowrap" data-node-id="54664:2989">
                2
              </p>
            </div>
            <p className="font-semibold leading-[1.3] not-italic relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54664:2991">
              Расскажите свою историю
            </p>
            <p className="font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54664:2990">
              Конструктор подскажет, о чём написать, или напишите текст самостоятельно.
            </p>
          </div>
          <div className="bg-[var(--surface-subtle,#f7fafc)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[28px] relative rounded-[16px] shrink-0 w-[410.773px]" data-node-id="54664:2992" data-name="Шаг 3">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="54664:2993" data-name="Верх">
              <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-start overflow-clip p-[12px] relative rounded-[12px] shrink-0" data-node-id="54664:2994" data-name="Иконка">
                <div className="relative shrink-0 size-[28px]" data-node-id="54664:2995" data-name="Иконка share">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShare} />
                </div>
              </div>
              <p className="font-semibold leading-[1.1] not-italic relative shrink-0 text-[28px] text-[color:var(--accent-grey,#8096a2)] tracking-[-0.14px] whitespace-nowrap" data-node-id="54664:3000">
                3
              </p>
            </div>
            <p className="font-semibold leading-[1.3] not-italic relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="54664:3002">
              Поделитесь сбором с близкими
            </p>
            <p className="font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54664:3001">
              Отправьте ссылку или карточку для соцсетей — средства поступят в НЖКЦ.
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[var(--surface-white,white)] content-stretch flex flex-col gap-[32px] items-start overflow-clip px-[55.84px] py-[56px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54664:3003" data-name="Сборы сообщества">
        <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="54664:3004" data-name="Заголовок">
          <div className="content-stretch flex flex-col gap-[10px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="54664:3005" data-name="Текст">
            <p className="font-semibold leading-[1.15] relative shrink-0 text-[36px] text-[color:var(--text-primary,#002d46)] tracking-[-0.36px]" data-node-id="54664:3006">
              Сборы сообщества
            </p>
            <p className="font-normal leading-[1.55] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54664:3007">
              Каждый сбор — чей-то личный повод помочь
            </p>
          </div>
          <Link href="/sbory" className="content-stretch cursor-pointer flex gap-[10px] h-[48px] items-center justify-center px-[8px] relative rounded-[var(--radius-m,10px)] shrink-0" data-node-id="54664:3008" data-name="Кнопка · Все сборы">
            <p className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)] text-left whitespace-nowrap" data-node-id="I54664:3008;54626:33">
              Все сборы
            </p>
            <div className="relative shrink-0 size-[20px]" data-node-id="I54664:3008;54626:34" data-name="Icon/arrow-right">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrowRight} />
            </div>
          </Link>
        </div>
        <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="54664:3017" data-name="Карточки">
          <div className="bg-[var(--surface-white,white)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch cursor-pointer flex flex-col items-start overflow-clip relative rounded-[var(--radius-xl,16px)] shrink-0 w-[410.773px]" data-node-id="54664:3018" data-name="Карточка сбора">
            <div className="content-stretch flex flex-col items-start overflow-clip pt-[12px] px-[12px] relative shrink-0 w-full" data-node-id="I54664:3018;54629:34" data-name="Обложка-обёртка">
              <div className="h-[216.43px] relative rounded-[var(--radius-l,12px)] shrink-0 w-full" data-node-id="I54664:3018;54629:35" data-name="Обложка">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--radius-l,12px)] size-full" src={img4} />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] h-[358.62px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative shrink-0 w-full" data-node-id="I54664:3018;54629:38" data-name="Содержимое">
              <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-node-id="I54664:3018;54629:39" data-name="Метки">
                <Component3 className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex h-[28px] items-center px-[10px] relative rounded-[var(--radius-s,8px)] shrink-0" propValue="День рождения" />
              </div>
              <Link href="/sbor/moy-den-rozhdeniya" className="font-semibold h-[47px] leading-[1.3] min-w-full not-italic overflow-hidden relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] text-ellipsis text-left w-[min-content]" data-node-id="I54664:3018;54629:42">
                Мой день рождения — помощь женщинам
              </Link>
              <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="I54664:3018;54629:43" data-name="Организатор">
                <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-center justify-center relative rounded-[20px] shrink-0 size-[32px]" data-node-id="I54664:3018;54629:44" data-name="Аватар">
                  <p className="font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#002d46)] text-left whitespace-nowrap" data-node-id="I54664:3018;54629:44;54626:121">
                    АС
                  </p>
                </div>
                <p className="font-normal leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#002d46)] text-left whitespace-nowrap" data-node-id="I54664:3018;54629:46">
                  Анна Солдатова
                </p>
              </div>
              <div className="border-[var(--border-subtle,#e3eaef)] border-solid border-t content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[16px] relative shrink-0 w-full" data-node-id="I54664:3018;54629:47" data-name="Прогресс сбора">
                <div className="content-stretch flex items-end justify-between not-italic overflow-clip relative shrink-0 text-left w-full whitespace-nowrap" data-node-id="I54664:3018;54629:48" data-name="Суммы">
                  <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="I54664:3018;54629:49" data-name="Собрано">
                    <p className="font-normal leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="I54664:3018;54629:50">
                      Собрано
                    </p>
                    <p className="font-semibold leading-[1.15] relative shrink-0 text-[22px] text-[color:var(--text-primary,#002d46)] tracking-[-0.066px]" data-node-id="I54664:3018;54629:51">
                      1 500 ₽
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2px] items-end overflow-clip relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="I54664:3018;54629:52" data-name="Цель">
                    <p className="font-normal leading-[1.45] relative shrink-0 text-[13px]" data-node-id="I54664:3018;54629:53">
                      Цель
                    </p>
                    <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px]" data-node-id="I54664:3018;54629:54">
                      6 000 ₽
                    </p>
                  </div>
                </div>
                <Component4 className="bg-[var(--surface-blue,#dbedf8)] h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-full" />
                <div className="content-stretch flex items-start justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 text-[14px] text-left w-full whitespace-nowrap" data-node-id="I54664:3018;54629:57" data-name="Мета">
                  <p className="font-semibold relative shrink-0 text-[color:var(--text-primary,#002d46)]" data-node-id="I54664:3018;54629:58">
                    25%
                  </p>
                  <p className="font-normal relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="I54664:3018;54629:59">
                    4 пожертвования · до 13.12.2026
                  </p>
                </div>
              </div>
              <Link href="/sbor/moy-den-rozhdeniya/donate" className="bg-[var(--primary-default,#002d46)] content-stretch cursor-pointer flex gap-[10px] h-[48px] items-center justify-center px-[24px] relative rounded-[var(--radius-m,10px)] shrink-0 w-full" data-node-id="I54664:3018;54629:60" data-name="Кнопка">
                <p className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-on-primary,white)] text-left whitespace-nowrap" data-node-id="I54664:3018;54629:60;54626:9">
                  Поддержать
                </p>
              </Link>
            </div>
          </div>
          <div className="bg-[var(--surface-white,white)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--radius-xl,16px)] shrink-0 w-[410.773px]" data-node-id="54664:3053" data-name="Карточка сбора">
            <div className="content-stretch flex flex-col items-start overflow-clip pt-[12px] px-[12px] relative shrink-0 w-full" data-node-id="I54664:3053;54629:34" data-name="Обложка-обёртка">
              <div className="h-[216.43px] relative rounded-[var(--radius-l,12px)] shrink-0 w-full" data-node-id="I54664:3053;54629:35" data-name="Обложка">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--radius-l,12px)] size-full" src={img2} />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] h-[358.62px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative shrink-0 w-full" data-node-id="I54664:3053;54629:38" data-name="Содержимое">
              <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-node-id="I54664:3053;54629:39" data-name="Метки">
                <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex h-[28px] items-center px-[10px] relative rounded-[var(--radius-s,8px)] shrink-0" data-node-id="I54664:3053;54629:40" data-name="Повод">
                  <p className="font-semibold leading-[1.4] not-italic relative shrink-0 text-[13px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="I54664:3053;54629:40;54626:57">
                    Свадьба
                  </p>
                </div>
              </div>
              <Link href="/sbor/svadba" className="font-semibold h-[47px] leading-[1.3] min-w-full not-italic overflow-hidden relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] text-ellipsis w-[min-content] whitespace-nowrap" data-node-id="I54664:3053;54629:42">
                Вместо цветов на нашу свадьбу
              </Link>
              <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="I54664:3053;54629:43" data-name="Организатор">
                <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-center justify-center relative rounded-[20px] shrink-0 size-[32px]" data-node-id="I54664:3053;54629:44" data-name="Аватар">
                  <p className="font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="I54664:3053;54629:44;54626:121">
                    ЕО
                  </p>
                </div>
                <p className="font-normal leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="I54664:3053;54629:46">
                  Екатерина и Илья Орловы
                </p>
              </div>
              <div className="border-[var(--border-subtle,#e3eaef)] border-solid border-t content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[16px] relative shrink-0 w-full" data-node-id="I54664:3053;54629:47" data-name="Прогресс сбора">
                <div className="content-stretch flex items-end justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="I54664:3053;54629:48" data-name="Суммы">
                  <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="I54664:3053;54629:49" data-name="Собрано">
                    <p className="font-normal leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="I54664:3053;54629:50">
                      Собрано
                    </p>
                    <p className="font-semibold leading-[1.15] relative shrink-0 text-[22px] text-[color:var(--text-primary,#002d46)] tracking-[-0.066px]" data-node-id="I54664:3053;54629:51">
                      18 400 ₽
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2px] items-end overflow-clip relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="I54664:3053;54629:52" data-name="Цель">
                    <p className="font-normal leading-[1.45] relative shrink-0 text-[13px]" data-node-id="I54664:3053;54629:53">
                      Цель
                    </p>
                    <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px]" data-node-id="I54664:3053;54629:54">
                      30 000 ₽
                    </p>
                  </div>
                </div>
                <Component4 className="bg-[var(--surface-blue,#dbedf8)] h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-full" />
                <div className="content-stretch flex items-start justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 text-[14px] w-full whitespace-nowrap" data-node-id="I54664:3053;54629:57" data-name="Мета">
                  <p className="font-semibold relative shrink-0 text-[color:var(--text-primary,#002d46)]" data-node-id="I54664:3053;54629:58">
                    61%
                  </p>
                  <p className="font-normal relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="I54664:3053;54629:59">
                    23 пожертвования · до 30.11.2026
                  </p>
                </div>
              </div>
              <Link href="/sbor/svadba/donate" className="bg-[var(--primary-default,#002d46)] content-stretch cursor-pointer flex gap-[10px] h-[48px] items-center justify-center px-[24px] relative rounded-[var(--radius-m,10px)] shrink-0 w-full" data-node-id="I54664:3053;54629:60" data-name="Кнопка">
                <p className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-on-primary,white)] text-left whitespace-nowrap" data-node-id="I54664:3053;54629:60;54626:9">
                  Поддержать
                </p>
              </Link>
            </div>
          </div>
          <div className="bg-[var(--surface-white,white)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--radius-xl,16px)] shrink-0 w-[410.773px]" data-node-id="54664:3161" data-name="Карточка сбора">
            <div className="content-stretch flex flex-col items-start overflow-clip pt-[12px] px-[12px] relative shrink-0 w-full" data-node-id="I54664:3161;54629:34" data-name="Обложка-обёртка">
              <div className="h-[216.43px] relative rounded-[var(--radius-l,12px)] shrink-0 w-full" data-node-id="I54664:3161;54629:35" data-name="Обложка">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--radius-l,12px)] size-full" src={img5} />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] h-[358.62px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative shrink-0 w-full" data-node-id="I54664:3161;54629:38" data-name="Содержимое">
              <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-node-id="I54664:3161;54629:39" data-name="Метки">
                <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex h-[28px] items-center px-[10px] relative rounded-[var(--radius-s,8px)] shrink-0" data-node-id="I54664:3161;54629:40" data-name="Повод">
                  <p className="font-semibold leading-[1.4] not-italic relative shrink-0 text-[13px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="I54664:3161;54629:40;54626:57">
                    Спортивное событие
                  </p>
                </div>
              </div>
              <Link href="/sbor/sport" className="font-semibold h-[47px] leading-[1.3] min-w-full not-italic overflow-hidden relative shrink-0 text-[18px] text-[color:var(--text-primary,#002d46)] text-ellipsis w-[min-content] whitespace-nowrap" data-node-id="I54664:3161;54629:42">
                Бежим за тех, кому нужна поддержка
              </Link>
              <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0" data-node-id="I54664:3161;54629:43" data-name="Организатор">
                <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-center justify-center relative rounded-[20px] shrink-0 size-[32px]" data-node-id="I54664:3161;54629:44" data-name="Аватар">
                  <p className="font-semibold leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="I54664:3161;54629:44;54626:121">
                    ОК
                  </p>
                </div>
                <p className="font-normal leading-[1.45] not-italic relative shrink-0 text-[14px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="I54664:3161;54629:46">
                  Ольга Ковалёва
                </p>
              </div>
              <div className="border-[var(--border-subtle,#e3eaef)] border-solid border-t content-stretch flex flex-col gap-[10px] items-start overflow-clip pt-[16px] relative shrink-0 w-full" data-node-id="I54664:3161;54629:47" data-name="Прогресс сбора">
                <div className="content-stretch flex items-end justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="I54664:3161;54629:48" data-name="Суммы">
                  <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0" data-node-id="I54664:3161;54629:49" data-name="Собрано">
                    <p className="font-normal leading-[1.45] relative shrink-0 text-[13px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="I54664:3161;54629:50">
                      Собрано
                    </p>
                    <p className="font-semibold leading-[1.15] relative shrink-0 text-[22px] text-[color:var(--text-primary,#002d46)] tracking-[-0.066px]" data-node-id="I54664:3161;54629:51">
                      12 750 ₽
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2px] items-end overflow-clip relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="I54664:3161;54629:52" data-name="Цель">
                    <p className="font-normal leading-[1.45] relative shrink-0 text-[13px]" data-node-id="I54664:3161;54629:53">
                      Цель
                    </p>
                    <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px]" data-node-id="I54664:3161;54629:54">
                      15 000 ₽
                    </p>
                  </div>
                </div>
                <Component4 className="bg-[var(--surface-blue,#dbedf8)] h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-full" />
                <div className="content-stretch flex items-start justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 text-[14px] w-full whitespace-nowrap" data-node-id="I54664:3161;54629:57" data-name="Мета">
                  <p className="font-semibold relative shrink-0 text-[color:var(--text-primary,#002d46)]" data-node-id="I54664:3161;54629:58">
                    85%
                  </p>
                  <p className="font-normal relative shrink-0 text-[color:var(--text-secondary,#4f6672)]" data-node-id="I54664:3161;54629:59">
                    31 пожертвование · до 20.11.2026
                  </p>
                </div>
              </div>
              <Link href="/sbor/sport/donate" className="bg-[var(--primary-default,#002d46)] content-stretch cursor-pointer flex gap-[10px] h-[48px] items-center justify-center px-[24px] relative rounded-[var(--radius-m,10px)] shrink-0 w-full" data-node-id="I54664:3161;54629:60" data-name="Кнопка">
                <p className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-on-primary,white)] text-left whitespace-nowrap" data-node-id="I54664:3161;54629:60;54626:9">
                  Поддержать
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[var(--surface-white,white)] content-stretch flex gap-[59.84px] items-center overflow-clip px-[55.84px] py-[56px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54664:3216" data-name="О НЖКЦ">
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[610.24px]" data-node-id="54664:3217" data-name="Текст">
          <Component3 className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex h-[28px] items-center px-[10px] relative rounded-[var(--radius-s,8px)] shrink-0" propValue="Кому помогают сборы" />
          <p className="font-semibold leading-[1.15] min-w-full not-italic relative shrink-0 text-[36px] text-[color:var(--text-primary,#002d46)] tracking-[-0.36px] w-[min-content]" data-node-id="54664:3220">
            Нижегородский женский кризисный центр
          </p>
          <p className="font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54664:3221">
            С 2010 года центр помогает женщинам, оказавшимся в трудной жизненной ситуации: даёт психологическую и юридическую поддержку, временное безопасное жильё и проводит просветительские программы.
          </p>
          <p className="font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--text-primary,#002d46)] w-[min-content]" data-node-id="54664:3222">
            Каждый личный сбор на «Складно» поддерживает работу центра. Все средства поступают напрямую в НЖКЦ.
          </p>
          <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0" data-node-id="54664:3223" data-name="Ссылки">
            <div className="bg-[var(--surface-white,white)] border-[1.5px] border-[var(--primary-default,#002d46)] border-solid content-stretch flex gap-[10px] h-[48px] items-center justify-center px-[24px] relative rounded-[var(--radius-m,10px)] shrink-0" data-node-id="54664:3224" data-name="Кнопка · Официальный сайт НЖКЦ">
              <Link href="https://crisis-center.ru/" className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)] whitespace-nowrap" data-node-id="I54664:3224;54626:21">
                Официальный сайт НЖКЦ
              </Link>
              <div className="relative shrink-0 size-[20px]" data-node-id="I54664:3224;54626:22" data-name="Icon/arrow-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrowRight} />
              </div>
            </div>
            <Link href="/reports" className="content-stretch cursor-pointer flex gap-[10px] h-[48px] items-center justify-center px-[8px] relative rounded-[var(--radius-m,10px)] shrink-0" data-node-id="54664:3231" data-name="Кнопка · Отчёты">
              <span className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)] text-left whitespace-nowrap" data-node-id="I54664:3231;54626:33">
                Отчёты
              </span>
              <div className="relative shrink-0 size-[20px]" data-node-id="I54664:3231;54626:34" data-name="Icon/arrow-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrowRight} />
              </div>
            </Link>
          </div>
        </div>
        <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[32px] relative rounded-[20px] shrink-0 w-[610.24px]" data-node-id="54664:3238" data-name="Виды помощи">
          <div className="bg-[var(--surface-white,white)] content-stretch flex gap-[16px] items-center overflow-clip px-[20px] py-[16px] relative rounded-[14px] shrink-0 w-full" data-node-id="54664:3239" data-name="Психологическая помощь">
            <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-start overflow-clip p-[10px] relative rounded-[10px] shrink-0" data-node-id="54664:3240" data-name="Иконка">
              <div className="relative shrink-0 size-[22px]" data-node-id="54664:3241" data-name="Иконка heart">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHeart1} />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[2px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="54664:3243" data-name="Текст">
              <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)]" data-node-id="54664:3244">
                Психологическая помощь
              </p>
              <p className="font-normal leading-[1.45] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54664:3245">
                Консультации и группы поддержки
              </p>
            </div>
          </div>
          <div className="bg-[var(--surface-white,white)] content-stretch flex gap-[16px] items-center overflow-clip px-[20px] py-[16px] relative rounded-[14px] shrink-0 w-full" data-node-id="54664:3246" data-name="Юридическая помощь">
            <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-start overflow-clip p-[10px] relative rounded-[10px] shrink-0" data-node-id="54664:3247" data-name="Иконка">
              <div className="relative shrink-0 size-[22px]" data-node-id="54664:3248" data-name="Иконка document">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDocument} />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[2px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="54664:3251" data-name="Текст">
              <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)]" data-node-id="54664:3252">
                Юридическая помощь
              </p>
              <p className="font-normal leading-[1.45] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54664:3253">
                Сопровождение и консультации юристов
              </p>
            </div>
          </div>
          <div className="bg-[var(--surface-white,white)] content-stretch flex gap-[16px] items-center overflow-clip px-[20px] py-[16px] relative rounded-[14px] shrink-0 w-full" data-node-id="54664:3254" data-name="Безопасная квартира">
            <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-start overflow-clip p-[10px] relative rounded-[10px] shrink-0" data-node-id="54664:3255" data-name="Иконка">
              <div className="relative shrink-0 size-[22px]" data-node-id="54664:3256" data-name="Иконка home">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[2px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="54664:3258" data-name="Текст">
              <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)]" data-node-id="54664:3259">
                Безопасная квартира
              </p>
              <p className="font-normal leading-[1.45] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54664:3260">
                Временное жильё для женщин в опасности
              </p>
            </div>
          </div>
          <div className="bg-[var(--surface-white,white)] content-stretch flex gap-[16px] items-center overflow-clip px-[20px] py-[16px] relative rounded-[14px] shrink-0 w-full" data-node-id="54664:3261" data-name="Просвещение">
            <div className="bg-[var(--surface-blue,#dbedf8)] content-stretch flex items-start overflow-clip p-[10px] relative rounded-[10px] shrink-0" data-node-id="54664:3262" data-name="Иконка">
              <div className="relative shrink-0 size-[22px]" data-node-id="54664:3263" data-name="Иконка megaphone">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMegaphone} />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[2px] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="54664:3265" data-name="Текст">
              <p className="font-semibold leading-[1.4] relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)]" data-node-id="54664:3266">
                Просвещение
              </p>
              <p className="font-normal leading-[1.45] relative shrink-0 text-[14px] text-[color:var(--text-secondary,#4f6672)]" data-node-id="54664:3267">
                Программы для горожан, специалистов и студентов
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[var(--surface-white,white)] content-stretch flex gap-[59.84px] items-center overflow-clip px-[55.84px] py-[56px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54664:3268" data-name="Прозрачность">
        <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-[610.24px]" data-node-id="54664:3269" data-name="Текст">
          <p className="font-semibold leading-[1.25] min-w-full not-italic relative shrink-0 text-[24px] text-[color:var(--text-primary,#002d46)] tracking-[-0.12px] w-[min-content]" data-node-id="54664:3270">
            Открытая отчётность
          </p>
          <p className="font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--text-secondary,#4f6672)] w-[min-content]" data-node-id="54664:3271">
            Публикуем, сколько собрано через платформу и на что направлены средства
          </p>
          <div className="bg-[var(--primary-default,#002d46)] content-stretch flex gap-[10px] h-[48px] items-center justify-center px-[24px] relative rounded-[var(--radius-m,10px)] shrink-0" data-node-id="54664:3281" data-name="Кнопка · Смотреть отчёты">
            <p className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-on-primary,white)] whitespace-nowrap" data-node-id="I54664:3281;54626:9">
              Смотреть отчёты
            </p>
            <div className="relative shrink-0 size-[20px]" data-node-id="I54664:3281;54626:10" data-name="Icon/arrow-right">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrowRight1} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[24px] items-center overflow-clip relative shrink-0 w-[610.24px]" data-node-id="54664:3272" data-name="Цифры">
          <Component2 className="bg-[var(--surface-white,white)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[6px] items-start not-italic px-[24px] py-[20px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-[293.12px] whitespace-nowrap" propValue1="108 650 ₽" propValue2="за 2026 год" />
          <Component2 className="bg-[var(--surface-white,white)] border border-[var(--border-default,#d5dfe6)] border-solid content-stretch flex flex-col gap-[6px] items-start not-italic px-[24px] py-[20px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-[293.12px] whitespace-nowrap" propValue="Передано в НЖКЦ" propValue1="100%" propValue2="за 2026 год" />
        </div>
      </div>
      <div className="bg-[var(--primary-default,#002d46)] content-stretch flex flex-col gap-[20px] items-center overflow-clip px-[55.84px] py-[72px] relative rounded-[var(--radius-xl,16px)] shrink-0 w-full" data-node-id="54664:3288" data-name="Финальный блок">
        <div className="relative shrink-0 size-[64px]" data-node-id="54664:3289" data-name="Знак «о»">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img6} />
        </div>
        <p className="font-semibold leading-[1.08] not-italic relative shrink-0 text-[56px] text-[color:var(--text-on-primary,white)] text-center tracking-[-1.12px] whitespace-nowrap" data-node-id="54664:3292">
          У каждого есть повод помогать
        </p>
        <p className="font-normal leading-[1.55] not-italic relative shrink-0 text-[18px] text-[color:var(--text-on-primary,white)] text-center w-[721.92px]" data-node-id="54664:3293">
          День рождения, свадьба, забег или просто желание поддержать — превратите свой повод в помощь женщинам, которым она нужна прямо сейчас.
        </p>
        <Link href="/create" className="bg-[var(--surface-white,white)] border-[1.5px] border-[var(--primary-default,#002d46)] border-solid content-stretch cursor-pointer flex gap-[10px] h-[48px] items-center justify-center px-[24px] relative rounded-[var(--radius-m,10px)] shrink-0" data-node-id="54664:3294" data-name="Кнопка · Создать сбор">
          <div className="relative shrink-0 size-[20px]" data-node-id="I54664:3294;54626:19" data-name="Иконка слева">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={img7} />
          </div>
          <p className="font-semibold leading-[1.2] not-italic relative shrink-0 text-[15px] text-[color:var(--text-primary,#002d46)] text-left whitespace-nowrap" data-node-id="I54664:3294;54626:21">
            Создать сбор
          </p>
        </Link>
      </div>
      <Footer />
    </div>
  );
}
