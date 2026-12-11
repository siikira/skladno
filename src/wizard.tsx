'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm, useWatch, type FieldPath } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Popover } from 'radix-ui'
import { DayPicker } from 'react-day-picker'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
import { useDropzone } from 'react-dropzone'
import { AlertCircle, ArrowRight, Check, Clock3, Info, Pencil } from 'lucide-react'
import { Button, ButtonLink, Input, Textarea } from './ui/primitives'
import { Back, Badge, Field, Stepper } from './ui/site'
import { covers, dateLabel, demoProfile, fundraiserPath, money, numberFrom, occasions, today, useDemo, type Draft, type Fund } from './model'
import { FundBody } from './funds'
import { SocialCardDownload } from './ui/social-card'
import { insertStoryExample, storyLimit, trackStoryExample } from './story-examples'

const credentialsSchema = z.object({
  email: z.string().trim().min(1, 'Укажите почту').pipe(z.email('Введите корректный адрес почты')),
  password: z.string().min(1, 'Введите пароль'),
})
const registrationSchema = credentialsSchema.extend({
  first: z.string().trim().min(1, 'Укажите имя'),
  last: z.string().trim().min(1, 'Укажите фамилию'),
  password: z.string().min(8, 'Не менее 8 символов, буквы и цифры').regex(/\p{L}/u, 'Добавьте букву').regex(/\d/, 'Добавьте цифру'),
  consent: z.boolean().refine(value => value, 'Подтвердите согласие'),
})

const loginSchema = credentialsSchema.extend({
  first: z.string(), last: z.string(), consent: z.boolean(),
})

export function AccountForm({ login = false, after = '/cabinet' }: { login?: boolean; after?: string }) {
  const router = useRouter()
  const setProfile = useDemo(state => state.setProfile)
  const { register, handleSubmit, formState: { errors } } = useForm({
    mode: 'onSubmit', resolver: zodResolver(login ? loginSchema : registrationSchema),
    defaultValues: { first: '', last: '', email: '', password: '', consent: false },
  })
  const destination = after.startsWith('/create') ? after : '/cabinet'
  const next = '/register' + (destination === '/cabinet' ? '' : '?next=' + encodeURIComponent(destination))
  return <main className="surface wizard">
    <Back href="/" />
    <div className="center grid max-w-[478px] gap-[10px]">
      <h1 className="heading-1">{login ? 'Войдите в аккаунт' : 'Создайте аккаунт'}</h1>
      {!login && <p className="muted">Аккаунт нужен, чтобы создать сбор, следить за прогрессом и делиться новостями с близкими</p>}
    </div>
    <form className="wizard-form account-form" autoComplete="off" noValidate onSubmit={handleSubmit(({ first, last, email }) => {
      const profile = login
        ? email.toLowerCase() === demoProfile.email ? demoProfile : { first: email.split('@')[0], last: '', email }
        : { first, last, email }
      setProfile(profile)
      router.push(after)
    })}>
      {!login && <div className="grid grid-cols-2 gap-4">
        <Field label="Имя" required htmlFor="first" error={errors.first?.message}><Input id="first" placeholder="Введите имя" {...register('first')} aria-invalid={!!errors.first} /></Field>
        <Field label="Фамилия" required htmlFor="last" error={errors.last?.message}><Input id="last" placeholder="Введите фамилию" {...register('last')} aria-invalid={!!errors.last} /></Field>
      </div>}
      <Field label="Почта" required htmlFor="email" error={errors.email?.message}>
        <Input type="email" id="email" placeholder="name@mail.ru" {...register('email')} aria-invalid={!!errors.email} />
      </Field>
      <Field label="Пароль" required htmlFor="password" error={errors.password?.message} hint={!login && 'Не менее 8 символов, буквы и цифры'}>
        <Input type="password" id="password" placeholder="Введите пароль" autoComplete={login ? 'current-password' : 'new-password'} {...register('password')} aria-invalid={!!errors.password}/>
      </Field>
      {!login && <div><label className="check-label"><input type="checkbox" {...register('consent')} />Я соглашаюсь с условиями использования и политикой конфиденциальности</label>
        {errors.consent && <p className="field-error" role="alert">{errors.consent.message}</p>}
      </div>}
      <Button type="submit">{login ? 'Войти' : 'Зарегистрироваться'}</Button>
      {login ? <div className="center small muted">Нет аккаунта? <Link href={next}>Зарегистрироваться</Link></div> :
        <>
          <div className="center small muted">Уже есть аккаунт? <Link href={'/login?next=' + encodeURIComponent(after)}>Войти</Link></div>
          <p className="center caption muted">* — обязательные поля</p>
        </>}
      {login && <Button variant="outline" onClick={() => {
        useDemo.getState().enableDemo()
        router.push(after)
      }}>Войти как Анна для показа</Button>}
    </form>
  </main>
}

const draftSchema = z.object({
  occasion: z.string().min(1, 'Выберите повод — так близким будет понятнее, почему вы создали сбор'),
  title: z.string().trim().min(1, 'Введите название сбора').max(100, 'До 100 символов'),
  goalType: z.enum(['', 'fixed', 'open']).refine(Boolean, 'Выберите тип цели'), goal: z.string(),
  story: z.string().trim().min(1, 'Расскажите свою историю').max(storyLimit, 'До 2000 символов'),
  cover: z.string().min(1, 'Выберите обложку'),
  end: z.string(),
}).superRefine((draft, context) => {
  if (draft.goalType === 'fixed' && (!/^\d+$/.test(draft.goal.replace(/[\s₽]/g, '')) || numberFrom(draft.goal) < 100)) {
    context.addIssue({ code: 'custom', path: ['goal'], message: 'Укажите сумму от 100 ₽' })
  }
  if (draft.end && draft.end < today()) context.addIssue({ code: 'custom', path: ['end'], message: 'Выберите сегодняшнюю или будущую дату' })
})

const fields: FieldPath<Draft>[][] = [
  ['occasion', 'title', 'goalType', 'goal'], ['story'], ['cover', 'end'],
]
const titles = ['Создайте свой сбор', 'Расскажите свою историю', 'Оформите страницу сбора', 'Проверьте страницу перед отправкой']

export function DateField({ value, change, error }: { value: string; change: (value: string) => void; error?: string }) {
  const [open, setOpen] = useState(false)
  const selected = value ? new Date(value + 'T12:00:00') : undefined
  return <Field label="Дата окончания (необязательно)" htmlFor="end-date" hint="Без даты сбор будет открыт, пока вы не завершите его сами" error={error}>
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <button id="end-date" className="input calendar-trigger" type="button" aria-invalid={!!error}>
          {value ? dateLabel(value) : <span className="muted">Выберите дату</span>} <img src="/figma/fa29a2ad13bd88e6.svg" alt=""/>
        </button>
      </Popover.Trigger>
      <Popover.Portal><Popover.Content className="calendar-popup" align="end" sideOffset={8} collisionPadding={12}>
        <DayPicker mode="single" locale={ru} weekStartsOn={1} defaultMonth={selected} selected={selected}
          onSelect={day => { change(day ? format(day, 'yyyy-MM-dd') : ''); setOpen(false) }} />
        {value && <Button variant="ghost" size="sm" onClick={() => { change(''); setOpen(false) }}>Убрать дату</Button>}
      </Popover.Content></Popover.Portal>
    </Popover.Root>
  </Field>
}

function CoverPicker({ value, change, validationError }: { value: string; change: (value: string) => void; validationError?: string }) {
  const [error, setError] = useState('')
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/jpeg': ['.jpg', '.jpeg'], 'image/png': ['.png'] },
    maxSize: 10 * 1024 * 1024, multiple: false,
    onDropAccepted: ([file]) => {
      setError('')
      const reader = new FileReader()
      reader.onload = () => { if (typeof reader.result === 'string') change(reader.result) }
      reader.onerror = () => setError('Не удалось открыть изображение')
      reader.readAsDataURL(file)
    },
    onDropRejected: () => setError('Выберите одно изображение JPG или PNG до 10 МБ'),
  })
  return <div className="grid gap-3">
    <div className="label">Обложка <span className="required">*</span></div>
    <p className="caption muted">Выберите обложку из галереи «Складно» или загрузите своё фото. Если на снимке есть другие люди, убедитесь, что они не против публикации.</p>
    <div className="cover-grid">
      {covers.map((cover, i) => <button key={cover} className="cover-option" type="button" aria-label={'Обложка ' + (i + 1)} aria-pressed={value === cover} onClick={() => { setError(''); change(cover) }}>
        <img src={cover} alt="" />{value === cover && <span className="cover-check"><Check size={17}/></span>}
      </button>)}
    </div>
    {value && !covers.includes(value) && <img className="cover max-w-[245px]" src={value} alt="Загруженная обложка" />}
    <div {...getRootProps({ className: 'upload' + (isDragActive ? ' is-dragging' : ''), 'aria-label': 'Загрузить своё изображение' })}>
      <input {...getInputProps()} /><img src="/figma/3454ca7e24c3a2ee.svg" alt=""/><span className="label">Загрузить своё изображение</span><span className="caption muted">JPG или PNG, до 10 МБ, 16:9</span>
    </div>
    {(error || validationError) && <p className="field-error" role="alert">{error || validationError}</p>}
  </div>
}

export function Wizard({ step }: { step: number }) {
  const router = useRouter()
  const draft = useDemo(state => state.draft)
  const profile = useDemo(state => state.profile) ?? demoProfile
  const editing = useDemo(state => state.editing)
  const isLiveEdit = useDemo(state => state.funds.some(fund => fund.id === editing && fund.status === 'active'))
  const saveDraft = useDemo(state => state.saveDraft)
  const { register, control, getValues, getFieldState, setValue, trigger, subscribe, formState: { errors } } = useForm<Draft>({
    resolver: zodResolver(draftSchema), defaultValues: draft, mode: 'onSubmit', shouldFocusError: false,
  })
  const values = useWatch({ control }) as Draft
  const [exampleError, setExampleError] = useState('')
  const storyField = register('story')

  function insertExample() {
    const { storyExample, setStoryExample } = useDemo.getState()
    const result = insertStoryExample(getValues('story'), storyExample)
    if (!result) {
      setExampleError('В истории недостаточно места, чтобы вставить пример.')
      return
    }

    setExampleError('')
    setStoryExample(result.example)
    setValue('story', result.story, { shouldDirty: true, shouldValidate: true })
  }
  const jump = (next: number) => {
    saveDraft(getValues(), next)
    router.push(next === 1 ? '/create' : '/create/' + next)
  }
  useEffect(() => {
    return subscribe({
      formState: { values: true },
      callback: () => saveDraft(getValues(), step),
    })
  }, [subscribe, getValues, saveDraft, step])
  const previous = step <= 2 ? '/create' : '/create/' + (step - 1)
  const nav = <div className="wizard-actions">
    <div className="row justify-center gap-4">
      {step > 1 && <Button variant="outline" onClick={() => jump(step - 1)}>Назад</Button>}
      <Button type="submit">Далее <img src="/figma/bc0bc87c02fac670.svg" alt=""/></Button>
    </div>
    <p className="caption muted row justify-center gap-1.5"><img src="/figma/8d9cde8954e8668c.svg" alt=""/>Черновик сохраняется автоматически — при возврате назад данные не потеряются</p>
  </div>
  const preview: Fund = {
    ...draft, id: editing ?? 'preview', author: profile.first + ' ' + profile.last,
    goalType: draft.goalType === 'fixed' ? 'fixed' : 'open',
    goal: draft.goalType === 'fixed' ? numberFrom(draft.goal) : null, status: 'active', published: today(), donations: [],
  }
  return <main className="surface wizard">
    <Back href={step === 1 ? '/cabinet' : previous} close={step === 1} />
    <h1 className="heading-1 center">{titles[step - 1]}</h1>
    <Stepper step={step} jump={jump} />
    {step === 4 ? <div className="wizard-review grid gap-5 w-full max-w-[1168px]">
      <div className="alert"><Info size={20}/><div><strong>Так страницу увидят ваши близкие</strong><br />Кнопка пожертвования станет активной после публикации.</div></div>
      <div className="border-card preview-browser">
        <div className="notice rounded-none border-0 caption muted py-3">● ● ●　skladno.ru/sbor/{editing ?? 'novyy-sbor'}</div>
        <div className="p-5 md:p-8"><FundBody fund={preview} isPreview /></div>
      </div>
      <div className="border-card grid gap-2">
        <strong>Перед отправкой</strong>
        {['Повод и название сбора', 'История', 'Обложка и дата окончания'].map((label, index) => <div key={label} className="row between small">
          <span className="row gap-2"><Check size={15}/>{label}</span><button className="text-link underline" onClick={() => jump(index + 1)}>Изменить</button>
        </div>)}
        <p className="caption muted mt-1">После отправки сбор пройдёт автоматическую проверку: текст — на деликатный контент и личные данные, изображения — на соответствие правилам платформы.</p>
      </div>
      <div className="row wrap justify-center gap-4">
        <Button variant="outline" onClick={() => jump(3)}><Pencil size={17}/>Вернуться к редактированию</Button>
        <Button onClick={async () => {
          if (!(await trigger())) {
            const invalid = fields.findIndex(group => group.some(field => getFieldState(field).invalid))
            jump(invalid >= 0 ? invalid + 1 : 1)
            return
          }
          saveDraft(getValues(), 4)
          const id = useDemo.getState().submit()
          router.push('/cabinet/status/' + id)
        }}>{isLiveEdit ? 'Сохранить изменения' : 'Отправить на проверку'}<ArrowRight size={20}/></Button>
      </div>
    </div> : <form className={'wizard-form ' + (step === 2 ? 'story-form' : step === 3 ? 'cover-form' : '')} noValidate onSubmit={async event => {
      event.preventDefault()
      if (await trigger(fields[step - 1])) jump(step + 1)
    }}>
      {step === 1 && <>
        {(errors.occasion || errors.title || errors.goalType || errors.goal) && <div className="alert error" role="alert"><AlertCircle size={20}/><div><strong>Проверьте поля формы</strong><br />Исправьте ошибки, чтобы перейти к следующему шагу.</div></div>}
        <p className="caption muted">* — обязательные поля</p>
        <fieldset className="field gap-3">
          <legend className="mb-3">Повод для сбора <span className="required">*</span></legend>
          <div className="occasion-list">{[occasions.slice(0,4), occasions.slice(4)].map((group, i) => <div key={i}>
            {group.map(occasion => <Button key={occasion} size="sm" variant={values.occasion === occasion ? 'primary' : 'subtle'} aria-pressed={values.occasion === occasion}
              onClick={() => setValue('occasion', values.occasion === occasion ? '' : occasion, { shouldValidate: !!errors.occasion })}>{occasion}</Button>)}
          </div>)}</div>
          {errors.occasion && <p className="field-error" role="alert">{errors.occasion.message}</p>}
        </fieldset>
        <Field label="Название сбора" required htmlFor="title" error={errors.title?.message}>
          <Input id="title" maxLength={100} placeholder="Например, мой день рождения — помощь женщинам" aria-invalid={!!errors.title} {...register('title')}/>
        </Field>
        <fieldset className="field gap-3.5">
          <legend className="mb-3.5">Цель сбора</legend>
          <div className="choices">
            <label><input type="radio" value="fixed" {...register('goalType')}/>С фиксированной суммой</label>
            <label><input type="radio" value="open" {...register('goalType')}/>Без фиксированной суммы</label>
          </div>
          {errors.goalType && <p className="field-error" role="alert">{errors.goalType.message}</p>}
          {values.goalType === 'fixed' && <Field label="Сумма цели" htmlFor="goal" error={errors.goal?.message} hint="Укажите сумму, к которой хотите прийти. Её можно изменить позже в личном кабинете.">
            <Input id="goal" inputMode="numeric" placeholder="Например, 10 000 ₽" aria-invalid={!!errors.goal} {...register('goal')}
              onBlur={event => {
                const entered = event.currentTarget.value
                if (entered.trim() && Number.isFinite(numberFrom(entered))) setValue('goal', money(numberFrom(entered)), { shouldValidate: !!errors.goal })
              }}/>
          </Field>}
        </fieldset>
      </>}
      {step === 2 && <div className="story-editor">
        <div className="grid gap-2">
          <Field label="История сбора" required htmlFor="story" error={errors.story?.message}>
            <Textarea id="story" maxLength={storyLimit} placeholder="Напишите свою историю здесь..." aria-invalid={!!errors.story} {...storyField}
              onChange={event => {
                const { storyExample, setStoryExample } = useDemo.getState()
                if (storyExample) {
                  setStoryExample(trackStoryExample(getValues('story'), event.target.value, storyExample))
                }
                setExampleError('')
                void storyField.onChange(event)
              }}/>
          </Field>
          <div className="row between gap-3 small"><button type="button" className="text-link" onClick={insertExample}>Вставить пример и отредактировать</button><strong className="text-xs whitespace-nowrap">{values.story.length} / {storyLimit}</strong></div>
          {exampleError && <p className="field-error" role="status">{exampleError}</p>}
        </div>
        <aside className="story-tips small">
          <div className="bg-[#dbedf8]">
            <strong className="row gap-2"><img src="/figma/433675f91d78d853.svg" alt=""/>Как написать историю</strong>
            <p>1. Назовите повод: день рождения, свадьба, забег</p>
            <p>2. Объясните, почему вам важна помощь женщинам</p>
            <p>3. Предложите присоединиться — любым вкладом</p>
          </div>
          <div className="bg-[#f3f7fa]"><strong>Пример начала</strong><p className="muted">«В этом году я решила отметить день рождения по-особенному — вместо подарков поддержать работу кризисного центра...»</p></div>
        </aside>
      </div>}
      {step === 3 && <>
        <CoverPicker value={values.cover} validationError={errors.cover?.message} change={cover => setValue('cover', cover, { shouldValidate: true })} />
        <DateField value={values.end} change={end => setValue('end', end, { shouldValidate: true })} error={errors.end?.message}/>
      </>}
      {nav}
    </form>}
  </main>
}

export function ReviewStatus({ fund }: { fund: Fund }) {
  const router = useRouter()
  const profile = useDemo(state => state.profile) ?? demoProfile
  const startEdit = useDemo(state => state.startEdit)
  const setStatus = useDemo(state => state.setStatus)
  const [copied, setCopied] = useState(false)
  const pending = fund.status === 'review'
  const published = fund.status === 'active'
  const path = fundraiserPath(fund.id)
  const displayedLink = 'skladno.ru' + path
  const title = published ? 'Сбор опубликован!' : pending ? 'Сбор отправлен на проверку' : fund.status === 'blocked' ? 'Сбор заблокирован' : 'Требуются исправления'
  const copy = async () => {
    await navigator.clipboard.writeText(new URL(path, window.location.origin).href)
    setCopied(true)
  }
  return <main className="surface wizard">
    <Back href="/cabinet">В личный кабинет</Back>
    <Stepper step={published || pending ? 5 : 4} />
    <div className="status-lead">
      <span className={'status-icon ' + (published ? 'success' : !pending ? 'problem' : '')}>{published ? <Check size={32}/> : pending ? <Clock3 size={32}/> : <Pencil size={30}/>}</span>
      <h1 className="heading-1">{title}</h1>
      <p className="muted">{published ? 'Проверка пройдена, страница доступна по ссылке. Расскажите о сборе близким — так он быстрее найдёт поддержку.' :
        pending ? 'Сбор проходит автоматическую проверку текста и изображений. Обычно это занимает не более 5 минут — о результате сообщим на почту ' + profile.email + '.' :
        fund.reason || 'Сбор пока не опубликован: автоматическая проверка нашла моменты, которые нужно поправить.'}</p>
    </div>
    {published ? <div className="grid gap-5 w-full max-w-[656px]">
      <div className="border-card row gap-5"><img src={fund.cover} alt="" className="cover max-w-[200px]"/>
        <div className="grid gap-2"><Badge tone="ok">Опубликован {dateLabel(fund.published)}</Badge><strong className="heading-3">{fund.title}</strong>
          <span className="small muted">{fund.goal ? 'Цель ' + money(fund.goal) : 'Без фиксированной суммы'}{fund.end ? ' · до ' + dateLabel(fund.end) : ''}</span></div>
      </div>
      <Field label="Ссылка на сбор" htmlFor="published-link"><div className="row gap-2.5"><Input id="published-link" value={displayedLink} readOnly onFocus={event => event.currentTarget.select()}/>
        <Button onClick={copy}>{copied ? 'Скопировано' : 'Копировать'}</Button></div></Field>
      <div className="grid sm:grid-cols-2 gap-3">
        <SocialCardDownload fund={fund} variant="subtle">Карточка для соцсетей</SocialCardDownload>
        <Button variant="subtle" onClick={async () => {
          if (navigator.share) await navigator.share({ title: fund.title, url: new URL(path, location.origin).href }).catch(() => {})
          else await copy()
        }}>Отправить в мессенджер</Button>
      </div>
      <div className="row wrap justify-center gap-4"><ButtonLink href={path} variant="outline">Открыть страницу сбора</ButtonLink><ButtonLink href="/cabinet" variant="ghost">В личный кабинет</ButtonLink></div>
    </div> : pending ? <div className="grid gap-5 w-full max-w-[722px]">
      <div className="border-card grid gap-5">
        {['Отправлен на проверку', 'Проверка текста и изображений', 'Публикация'].map((label, i) => <div key={label} className="row items-start gap-3.5">
          <span className={'timeline-circle timeline-' + i}>{i === 0 ? <Check size={16}/> : i === 1 ? <Clock3 size={17}/> : null}</span>
          <div><p className="medium font-medium">{label}</p><p className="caption muted">{['Сегодня', 'Автоматически: деликатный контент, личные данные, правила платформы', 'Сбор станет доступен по ссылке'][i]}</p></div>
        </div>)}
      </div>
      <div className="row wrap justify-center gap-4"><ButtonLink href="/cabinet">Перейти в личный кабинет</ButtonLink><ButtonLink href={path} variant="outline">Посмотреть страницу</ButtonLink></div>
      <p className="center caption muted"><Link className="underline" href="/admin">Перейти к проверке в демо-админке</Link></p>
    </div> : <div className="grid gap-5 w-full max-w-[722px]">
      <div className="alert error"><AlertCircle size={20}/><p>{fund.reason || 'Проверьте историю сбора и обложку. Остальные данные сохранены.'}</p></div>
      {fund.status === 'changes' && <div className="row wrap justify-center gap-4">
        <Button onClick={() => { startEdit(fund); router.push('/create/2') }}><Pencil size={18}/>Перейти к исправлениям</Button>
        <ButtonLink href="/cabinet" variant="outline">Сохранить и выйти</ButtonLink>
      </div>}
      {fund.status === 'blocked' && <Button variant="outline" onClick={() => { setStatus(fund.id, 'review'); router.push('/admin') }}>Отправить на повторную проверку</Button>}
    </div>}
  </main>
}
