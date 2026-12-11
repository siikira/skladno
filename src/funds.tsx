'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AlertCircle, CalendarDays, Check, Clock3, Copy, Eye, Flag, Heart, Info, LockKeyhole, Plus, Quote, RefreshCw, Share2, ShieldCheck, Upload, X } from 'lucide-react'
import { Button, ButtonLink, Input, Modal, Textarea } from './ui/primitives'
import { Avatar, Back, Badge, Field, Progress } from './ui/site'
import { count, dateLabel, fundraiserPath, money, numberFrom, occasions, percent, total, useDemo, type Donation, type Fund, type FundUpdate } from './model'

export const countLabel = (number: number) => {
  const ending = new Intl.PluralRules('ru').select(number)
  return number + ' ' + (ending === 'one' ? 'пожертвование' : ending === 'few' ? 'пожертвования' : 'пожертвований')
}

export function StatusBadge({ fund }: { fund: Fund }) {
  if (fund.status === 'active') return <Badge tone="ok">Идёт сбор</Badge>
  if (fund.status === 'completed') return <Badge tone="gray">Сбор завершён {dateLabel(fund.finished ?? fund.end)}</Badge>
  if (fund.status === 'review') return <Badge tone="warn">На проверке</Badge>
  if (fund.status === 'changes') return <Badge tone="error">Нужны исправления</Badge>
  return <Badge tone="error">Заблокирован</Badge>
}

export function FundImage({ fund, className = '' }: { fund: Fund; className?: string }) {
  return <img src={fund.cover} className={'cover ' + className} alt="" />
}

export function FundProgress({ fund, label = 'Собрано' }: { fund: Fund; label?: string }) {
  const amount = total(fund)
  return <div className="fund-progress">
    <div className="row between items-end gap-3">
      <div><p className="caption muted">{label}</p><strong className="amount">{money(amount)}</strong></div>
      {fund.goal && <div className="text-right"><p className="caption muted">Цель</p><strong>{money(fund.goal)}</strong></div>}
    </div>
    {fund.goal && <Progress value={percent(fund)} />}
    <div className="row between wrap gap-2 small">
      {fund.goal && <strong>{amount >= fund.goal ? 'Цель достигнута' : money(fund.goal - amount) + ' до цели'}</strong>}
      <span className="muted ml-auto">{countLabel(count(fund))}</span>
    </div>
  </div>
}

export function Catalog() {
  const funds = useDemo(state => state.funds)
  const [tab, setTab] = useState('all')
  const [occasion, setOccasion] = useState('')
  const [sort, setSort] = useState('new')
  const [expanded, setExpanded] = useState(false)
  const publicFunds = funds.filter(fund => ['active', 'completed'].includes(fund.status))
  const active = publicFunds.filter(fund => fund.status === 'active').length
  const tabs = [
    ['all', 'Все', publicFunds.length], ['active', 'Идут', active], ['completed', 'Завершённые', publicFunds.length - active],
  ] as const
  const filtered = publicFunds.filter(fund => (tab === 'all' || fund.status === tab) && (!occasion || fund.occasion === occasion)).sort((a, b) => {
    if (sort === 'amount') return total(b) - total(a)
    if (sort === 'deadline') return (a.end || '9999').localeCompare(b.end || '9999')
    if (sort === 'old') return a.published.localeCompare(b.published)
    return b.published.localeCompare(a.published)
  })
  return <main className="surface catalog">
    <div className="crumb"><Link href="/">Главная</Link><span>/</span>Сборы</div>
    <div className="row between wrap gap-4">
      <div className="grid gap-2"><h1 className="heading-1">Все сборы</h1><p className="muted">Личные сборы в пользу Нижегородского женского кризисного центра</p></div>
      <ButtonLink href="/create"><Plus size={20}/>Создать сбор</ButtonLink>
    </div>
    <div className="row between wrap items-end gap-4">
      <div className="tabs">{tabs.map(([value, label, size]) => <button key={value} type="button" aria-pressed={tab === value} onClick={() => { setTab(value); setExpanded(false) }}>{label} · {size}</button>)}</div>
      <div className="row wrap gap-3"><Field label="Повод" htmlFor="occasion-filter"><select id="occasion-filter" className="input" value={occasion} onChange={event => { setOccasion(event.target.value); setExpanded(false) }}>
        <option value="">Все поводы</option>{occasions.map(item => <option key={item}>{item}</option>)}
      </select></Field>
        <Field label="Сортировка" htmlFor="sort"><select id="sort" className="input" value={sort} onChange={event => setSort(event.target.value)}>
          <option value="new">Сначала новые</option><option value="old">Сначала старые</option><option value="amount">По собранной сумме</option><option value="deadline">По дате завершения</option>
        </select></Field></div>
    </div>
    <div className="catalog-grid">{filtered.slice(0, expanded ? undefined : 6).map(fund => <FundCard key={fund.id} fund={fund} />)}</div>
    {!filtered.length && <div className="notice center">По этим условиям сборов нет.</div>}
    {filtered.length >= 6 && !expanded && <div className="center"><Button variant="outline" onClick={() => setExpanded(true)}>Показать ещё</Button></div>}
    {expanded && <p className="caption muted center">Все сборы показаны</p>}
  </main>
}

function FundCard({ fund }: { fund: Fund }) {
  const url = fundraiserPath(fund.id)
  return <article className={'fund-card ' + (fund.status === 'completed' ? 'fund-card-complete' : '')}>
    <Link href={url} aria-label={fund.title}><FundImage fund={fund} /></Link>
    <div className="fund-card-details">
      <div className="row wrap gap-2"><Badge>{fund.occasion}</Badge>{fund.status === 'completed' && <StatusBadge fund={fund}/>}</div>
      <h2 className="heading-3"><Link href={url}>{fund.title}</Link></h2>
      <div className="row gap-2.5 small"><Avatar name={fund.author}/>{fund.author}</div>
      <div className="divider" />
      <FundProgress fund={fund} />
      <ButtonLink href={fund.status === 'completed' ? url : url + '/donate'} variant={fund.status === 'completed' ? 'outline' : 'primary'}>{fund.status === 'completed' ? 'Посмотреть итоги' : 'Поддержать'}</ButtonLink>
    </div>
  </article>
}

export function Donors({ donations }: { donations: Donation[] }) {
  if (!donations.length) return <p className="notice muted small">Здесь появятся пожертвования.</p>
  return <div className="donors">{donations.map(donation => <div key={donation.id} className="donor">
    <div className="row gap-2.5"><Avatar name={donation.name === 'Анонимно' ? '—' : donation.name.split(' ')[0]} /><span>{donation.name}</span></div>
    <span className="muted small">{donation.note || '—'}</span>
    <strong className="small text-right">{money(donation.amount)}</strong>
    <span className="muted small text-right">{dateLabel(donation.date)}</span>
  </div>)}</div>
}

async function copyFundLink(fund: Fund) {
  await navigator.clipboard.writeText(new URL(fundraiserPath(fund.id), location.origin).href)
}

function downloadSocialCard(fund: Fund) {
  const canvas = document.createElement('canvas')
  canvas.width = 960
  canvas.height = 960
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.fillStyle = '#002d46'
  ctx.fillRect(0, 0, 960, 960)
  ctx.fillStyle = 'white'
  ctx.font = '700 66px Inter, sans-serif'
  ctx.fillText('складн', 74, 140)
  const logo = new Image()
  logo.onload = () => { ctx.drawImage(logo, 315, 92, 52, 52); finish() }
  logo.onerror = finish
  logo.src = '/figma/580d2c437d4d4ec6.svg'
  function finish() {
    if (!ctx) return
    ctx.font = '600 52px Inter, sans-serif'
    let line = ''
    let y = 275
    for (const word of fund.title.split(' ')) {
      const candidate = line + (line ? ' ' : '') + word
      if (ctx.measureText(candidate).width > 800 && line) { ctx.fillText(line, 74, y, 800); y += 66; line = word }
      else line = candidate
    }
    ctx.fillText(line, 74, y, 800)
    ctx.font = '400 36px Inter, sans-serif'
    ctx.fillText(money(total(fund)) + (fund.goal ? ' из ' + money(fund.goal) : ''), 74, 746)
    ctx.fillStyle = '#dbedf8'
    ctx.fillRect(74, 793, 812, 16)
    ctx.fillStyle = '#f74624'
    ctx.fillRect(74, 793, 812 * Math.min(100, percent(fund)) / 100, 16)
    const link = document.createElement('a')
    link.href = canvas.toDataURL('image/png')
    link.download = 'skladno-' + fund.id + '.png'
    link.click()
  }
}

export function ShareModal({ fund, open, close }: { fund: Fund; open: boolean; close: () => void }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => { if (!open) setCopied(false) }, [open])
  return <Modal title="Поделиться сбором" description="Отправьте ссылку близким или опубликуйте карточку в соцсетях." open={open} onOpenChange={value => { if (!value) close() }}>
    <Field label="Ссылка на сбор" htmlFor="share-url"><div className="row gap-2.5"><Input id="share-url" value={'skladno.ru' + fundraiserPath(fund.id)} readOnly onFocus={event => event.currentTarget.select()} />
      <Button onClick={async () => { await copyFundLink(fund); setCopied(true) }}><Copy size={17}/>{copied ? 'Скопировано' : 'Копировать'}</Button></div></Field>
    <div className="notice row gap-5">
      <div className="social-card"><strong>складн<img src="/figma/580d2c437d4d4ec6.svg" width="14" height="14" alt="о" /></strong><p>{fund.title}</p><p>{money(total(fund))}{fund.goal ? ' из ' + money(fund.goal) : ''}</p><Progress value={percent(fund)} /></div>
      <div className="grid gap-2"><strong>Карточка для соцсетей</strong><p className="small muted">Квадратная картинка с названием и прогрессом сбора — для историй и постов.</p>
        <Button variant="outline" size="sm" className="justify-self-start" onClick={() => downloadSocialCard(fund)}><Upload size={16}/>Скачать карточку</Button></div>
    </div>
    <div className="row between wrap gap-3"><ButtonLink href={fundraiserPath(fund.id)} size="sm" variant="ghost" onClick={close}><Eye size={18}/>Открыть страницу сбора</ButtonLink><Button onClick={close}>Готово</Button></div>
  </Modal>
}

function Beneficiary() {
  return <div className="beneficiary">
    <img src="/figma/580d2c437d4d4ec6.svg" width="40" height="40" alt="" />
    <div className="grid gap-1">
      <h2 className="heading-3">Кому помогают сборы</h2>
      <p className="small muted">Все средства поступают Нижегородскому женскому кризисному центру. Центр оказывает психологическую, юридическую и социальную помощь женщинам, оказавшимся в трудной жизненной ситуации.</p>
      <Link href="/about" className="small font-semibold underline">Подробнее о НЖКЦ</Link>
    </div>
  </div>
}

function UpdateCard({ update }: { update: FundUpdate }) {
  const snapshot = update.progress
  return <article className="notice grid gap-3">
    <div className="row between wrap gap-2"><h3 className="heading-3">{update.title}</h3>{update.pinned && <Badge>Закреплено</Badge>}</div>
    <p className="whitespace-pre-wrap">{update.text}</p>
    {snapshot && <div className="grid gap-2"><strong className="small">Собрано {money(snapshot.amount)}{snapshot.goal ? ' из ' + money(snapshot.goal) : ''}</strong>
      {snapshot.goal && <Progress value={Math.round(100 * snapshot.amount / snapshot.goal)}/>}</div>}
  </article>
}

export function FundBody({ fund, isPreview = false }: { fund: Fund; isPreview?: boolean }) {
  const [share, setShare] = useState(false)
  const [copied, setCopied] = useState(false)
  const completed = fund.status === 'completed'
  const Title = isPreview ? 'h2' : 'h1'
  const pinned = fund.updates?.filter(update => update.pinned) ?? []
  const news = fund.updates?.filter(update => !update.pinned) ?? []
  return <div className="fund-layout">
    <article className="fund-story">
      <div className="grid gap-4">
        <div className="row wrap gap-2"><Badge>{fund.occasion}</Badge><StatusBadge fund={fund}/></div>
        <Title className="fund-title">{fund.title}</Title>
        <div className="row gap-3"><Avatar name={fund.author}/><div className="grid small"><strong>{fund.author}</strong><span className="caption muted">Организатор сбора</span></div></div>
        {!completed && <div className="row wrap gap-5 small muted"><span className="row gap-1.5"><CalendarDays size={15}/>Опубликован {dateLabel(fund.published)}</span>
          {fund.end && <span className="row gap-1.5"><Clock3 size={15}/>Завершится {dateLabel(fund.end)}</span>}
        </div>}
      </div>
      {completed && fund.showResults !== false && <div className="result-box grid gap-3">
        <h2 className="heading-2 row gap-2"><Flag size={20}/>Итоги сбора</h2><FundProgress fund={fund}/>
        <p className="caption muted">Сбор шёл с {dateLabel(fund.published)} по {dateLabel(fund.finished || fund.end)}. Средства переданы в НЖКЦ.</p>
      </div>}
      {completed && fund.thankYou && <div className="border-card row items-start gap-4"><Quote size={20}/><div><strong className="small">Слово организатора</strong><p className="mt-2 whitespace-pre-wrap">{fund.thankYou}</p></div></div>}
      {pinned.map((update, index) => <UpdateCard key={index} update={update}/>)}
      <FundImage fund={fund} />
      <section className="grid gap-3">
        <h2 className="heading-2">История</h2>
        {fund.story.split(/\n\n+/).map((part, index) => <p key={index} className="whitespace-pre-wrap">{part}</p>)}
      </section>
      {!!news.length && <section className="grid gap-3"><h2 className="heading-2">Новости</h2>{news.map((update, index) => <UpdateCard key={index} update={update}/>)}</section>}
      {!completed && <div className="row wrap gap-3">
        <Button variant="outline" size="sm" disabled={isPreview} onClick={async () => { await copyFundLink(fund); setCopied(true) }}><Copy size={16}/>{copied ? 'Ссылка скопирована' : 'Скопировать ссылку'}</Button>
        {!isPreview && <Button variant="outline" size="sm" onClick={() => setShare(true)}><Share2 size={16}/>Поделиться</Button>}
      </div>}
      {fund.showResults !== false && <section className="grid gap-3">
        <div className="row between wrap gap-2"><h2 className="heading-2">Поддержали сбор</h2><Badge>{countLabel(count(fund))}</Badge></div>
        <Donors donations={fund.donations}/>
        <p className="caption muted">Донор сам выбирает, показывать ли своё имя. Контакты и платёжные данные не публикуются.</p>
      </section>}
    </article>
    <aside className="grid gap-4 self-start">
      {completed ? <div className="border-card grid gap-3">
        <h2 className="heading-3">Сбор завершён</h2>
        <p className="small muted">Пожертвования в этот сбор больше не принимаются. Вы можете поддержать другой сбор или создать свой.</p>
        <ButtonLink href="/create"><Plus size={18}/>Создать свой сбор</ButtonLink>
        <ButtonLink href="/sbory" variant="outline">Посмотреть другие сборы</ButtonLink>
      </div> : <div className="border-card grid gap-4">
        <FundProgress fund={fund}/>
        {!isPreview && fund.status === 'active' && <ButtonLink href={fundraiserPath(fund.id) + '/donate'}><Heart size={18}/>Поддержать сбор</ButtonLink>}
        <p className="caption muted row items-start gap-2"><ShieldCheck size={17} className="shrink-0"/>Оплата на защищённой странице ЮKassa — СБП или банковская карта. Средства поступают в НЖКЦ.</p>
      </div>}
      <Beneficiary />
    </aside>
    <ShareModal fund={fund} open={share} close={() => setShare(false)} />
  </div>
}

export function FundPage({ fund }: { fund: Fund }) {
  return <main className="surface grid gap-6">
    <Back href="/sbory">Все сборы</Back>
    {fund.status === 'blocked' ? <div className="notice grid gap-3"><h1 className="heading-1">Сбор заблокирован</h1><p className="muted">Страница сбора недоступна.</p></div> :
      <>
        {(fund.status === 'review' || fund.status === 'changes') && <div className="alert"><Info size={20}/>Предпросмотр. Сбор пока не опубликован.</div>}
        <FundBody fund={fund} isPreview={fund.status !== 'active' && fund.status !== 'completed'} />
      </>}
  </main>
}

function PaymentFund({ fund }: { fund: Fund }) {
  return <div className="row gap-3.5"><FundImage fund={fund} className="max-w-[120px] shrink-0" />
    <div className="grid gap-0.5"><p className="caption muted">Сбор</p><strong className="small">{fund.title}</strong><p className="caption muted">Организатор: {fund.author}</p></div>
  </div>
}

const paymentSchema = z.object({
  preset: z.number(), custom: z.string(), donor: z.string().trim().max(80), anonymous: z.boolean(), note: z.string().trim().max(300),
}).refine(data => {
  const amount = data.custom.trim() ? numberFrom(data.custom) : data.preset
  return Number.isInteger(amount) && amount >= 100 && amount <= 1000000
}, { path: ['custom'], message: 'Укажите сумму от 100 до 1 000 000 ₽' })

const donationPresets = [300, 500, 1000, 2000]

export function Donate({ fund }: { fund: Fund }) {
  const router = useRouter()
  const previousPayment = useDemo(state => state.payment)
  const setPayment = useDemo(state => state.setPayment)
  const path = fundraiserPath(fund.id)
  const previous = previousPayment && previousPayment.fundId === fund.id && !previousPayment.paid ? previousPayment : null
  const previousPreset = previous && donationPresets.includes(previous.amount) ? previous.amount : 0
  const { register, control, setValue, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(paymentSchema),
    defaultValues: { preset: previousPreset, custom: previous && !previousPreset ? String(previous.amount) : '', donor: previous?.name === 'Анонимно' ? '' : previous?.name ?? '', anonymous: previous?.name === 'Анонимно', note: previous?.note ?? '' },
  })
  const fields = useWatch({ control })
  const amount = fields.custom?.trim() ? numberFrom(fields.custom) : fields.preset ?? 0
  if (fund.status !== 'active') return <FundPage fund={fund} />
  return <main className="surface grid gap-6">
    <Back href={path}>Вернуться к сбору</Back>
    <form noValidate className="fund-layout" onSubmit={handleSubmit(values => {
      setPayment({ fundId: fund.id, amount: values.custom.trim() ? numberFrom(values.custom) : values.preset, name: values.anonymous ? 'Анонимно' : values.donor || 'Анонимно', note: values.note })
      router.push(path + '/payment')
    })}>
      <div className="grid gap-8">
        <div className="grid gap-2"><h1 className="heading-1">Выберите сумму</h1><p className="muted">Любой вклад важен. Выберите комфортную сумму или укажите свою.</p></div>
        <div className="grid gap-3.5">
          <strong className="label">Сумма пожертвования <span className="required">*</span></strong>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{donationPresets.map(value => <Button key={value} className="amount-option" variant={value === amount && !fields.custom ? 'primary' : 'subtle'} aria-pressed={value === amount && !fields.custom} onClick={() => { setValue('preset', value); setValue('custom', '', { shouldValidate: !!errors.custom }) }}>{money(value)}</Button>)}</div>
          <Field label="Или другая сумма" htmlFor="donation-amount" hint="От 100 ₽" error={errors.custom?.message}><Input id="donation-amount" inputMode="numeric" placeholder="Например, 1 500 ₽" aria-invalid={!!errors.custom} {...register('custom')} /></Field>
        </div>
        <div className="notice row items-start gap-4"><span className="support-icon"><ShieldCheck size={24}/></span><div className="grid gap-2">
          <strong className="label">Оплата на защищённой странице ЮKassa</strong>
          <p className="small muted">После нажатия «Перейти к оплате» откроется страница ЮKassa — там можно выбрать удобный способ. Данные карты вводятся только на стороне ЮKassa, «Складно» их не получает.</p>
          <div className="row gap-2"><Badge>СБП</Badge><Badge>Банковская карта</Badge></div>
        </div></div>
        <div className="grid gap-3">
          <strong className="label">Как показать вас в списке поддержавших</strong>
          <Field label="Имя (необязательно)" htmlFor="donor"><Input id="donor" maxLength={80} placeholder="Например, Света" {...register('donor')}/></Field>
          <div className="grid gap-1"><label className="check-label"><input type="checkbox" {...register('anonymous')}/>Пожертвовать анонимно</label>
            <p className="caption muted">{fields.anonymous || !fields.donor?.trim() ? 'В списке будет указано «Анонимно».' : 'Имя появится в списке поддержавших сбор.'}</p></div>
        </div>
        <Field label="Пожелание автору (необязательно)" htmlFor="donor-note" hint={'Пожелание будет видно на странице сбора · ' + (fields.note?.length ?? 0) + ' / 300'}>
          <Textarea id="donor-note" maxLength={300} placeholder="Напишите несколько слов поддержки..." {...register('note')}/>
        </Field>
      </div>
      <aside className="border-card payment-summary grid gap-4 self-start">
        <PaymentFund fund={fund}/><div className="divider"/>
        <div className="grid gap-2 small"><div className="row between gap-3"><span className="muted">Сумма</span><strong>{money(Number.isFinite(amount) ? amount : 0)}</strong></div>
          <div className="row between gap-3"><span className="muted">В списке поддержавших</span><strong>{fields.anonymous ? 'Анонимно' : fields.donor?.trim() || 'Анонимно'}</strong></div></div>
        <div className="divider"/>
        <div className="row between"><strong>Итого</strong><strong className="amount">{money(Number.isFinite(amount) ? amount : 0)}</strong></div>
        <Button type="submit">Перейти к оплате</Button>
        <p className="caption muted row items-start gap-2"><LockKeyhole size={16} className="shrink-0"/>Платёж проводит ЮKassa. Данные банковских карт не передаются и не хранятся на «Складно».</p>
      </aside>
    </form>
  </main>
}

export function PaymentResult({ fund, phase }: { fund: Fund; phase: 'payment' | 'failed' | 'thanks' }) {
  const router = useRouter()
  const payment = useDemo(state => state.payment)
  const pay = useDemo(state => state.pay)
  const [share, setShare] = useState(false)
  const path = fundraiserPath(fund.id)
  const success = phase === 'thanks'
  const failed = phase === 'failed'
  const [gateway, setGateway] = useState(false)
  if (!payment || payment.fundId !== fund.id || (success && !payment.paid)) return <Donate fund={fund} />
  return <main className="surface wizard">
    <Back href={phase === 'payment' ? path + '/donate' : path}>{phase === 'payment' ? 'Изменить сумму' : 'Вернуться к сбору'}</Back>
    <div className="status-lead">
      <span className={'status-icon payment-icon ' + (success ? 'success' : failed ? 'problem' : '')}>
        {success ? <Check size={34}/> : failed ? <X size={34}/> : <span className="spinner" />}
      </span>
      <h1 className="heading-1">{success ? 'Спасибо за поддержку!' : failed ? 'Оплата не прошла' : 'Переходим на страницу ЮKassa'}</h1>
      <p className="muted">{success ? 'Ваше пожертвование ' + money(payment.amount) + ' учтено в демо сбора.' :
        failed ? 'Так бывает: например, при нехватке средств, ограничениях банка или если окно оплаты было закрыто.' :
        'На странице ЮKassa можно выбрать СБП или банковскую карту. В демо результат платежа можно выбрать вручную.'}</p>
    </div>
    <div className="grid gap-5 w-full max-w-[722px]">
      {failed && <div className="alert error"><AlertCircle size={20}/><p><strong>Деньги не списаны</strong><br/>Платёж был отклонён. Попробуйте ещё раз — способ оплаты можно выбрать заново.</p></div>}
      <div className="border-card grid gap-4">
        <PaymentFund fund={fund}/><div className="divider"/>
        {success ? <FundProgress fund={fund} label="Собрано теперь" /> : <div className="row between"><span className="caption muted">Сумма</span><strong className="heading-3">{money(payment.amount)}</strong></div>}
      </div>
      {success && <div className="alert row items-center"><img src="/figma/580d2c437d4d4ec6.svg" width="40" height="40" alt=""/><p>Вы поддерживаете работу Нижегородского женского кризисного центра: психологическую, юридическую и социальную помощь женщинам.</p></div>}
      <div className="row wrap justify-center gap-4">
        {success ? <><Button onClick={() => setShare(true)}><Share2 size={18}/>Рассказать друзьям о сборе</Button><ButtonLink href={path} variant="outline">Вернуться к сбору</ButtonLink></> :
          failed ? <><ButtonLink href={path + '/payment'}><RefreshCw size={18}/>Попробовать снова</ButtonLink><ButtonLink href={path + '/donate'} variant="outline">Изменить сумму</ButtonLink></> :
            <Button variant="outline" onClick={() => setGateway(true)}>Страница не открылась? Перейти вручную</Button>}
      </div>
    </div>
    <ShareModal fund={fund} open={share} close={() => setShare(false)} />
    <Modal title="Демонстрационная оплата" description={'Разовое пожертвование ' + money(payment.amount) + '. Выберите результат для показа.'} open={gateway} onOpenChange={setGateway}>
      <div className="row wrap gap-3"><Button onClick={() => {
        if (pay() || useDemo.getState().payment?.paid) router.push(path + '/thanks')
        else router.push(path + '/failed')
      }}>Подтвердить оплату</Button><Button variant="outline" onClick={() => router.push(path + '/failed')}>Показать ошибку</Button></div>
    </Modal>
  </main>
}
