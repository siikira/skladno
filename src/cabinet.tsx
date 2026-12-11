'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { differenceInCalendarDays, parseISO } from 'date-fns'
import { ArrowRight, Eye, Flag, History, Info, LayoutGrid, LogOut, Pencil, Plus, Settings, Sparkles } from 'lucide-react'
import { Button, ButtonLink, Input, Modal, Textarea } from './ui/primitives'
import { Avatar, Badge, Field, Progress } from './ui/site'
import { countLabel, Donors, FundImage, ShareModal, StatusBadge } from './funds'
import { DateField } from './wizard'
import { count, covers, dateLabel, demoId, demoProfile, fundraiserPath, money, numberFrom, percent, today, total, useDemo, type Fund } from './model'

const sidebar = [
  ['/cabinet', 'Мои сборы', LayoutGrid], ['/cabinet/history', 'История', History], ['/cabinet/settings', 'Настройки', Settings],
] as const

export function Cabinet({ children, tab = 'funds' }: { children: React.ReactNode; tab?: 'funds' | 'history' | 'settings' }) {
  const router = useRouter()
  const profile = useDemo(state => state.profile) ?? demoProfile
  const fullName = profile.first + ' ' + profile.last
  return <main className="surface cabinet-layout">
    <aside className="cabinet-menu">
      <div className="row gap-3.5 px-2 mb-4"><Avatar name={fullName}/><strong className="small">{fullName}</strong></div>
      <nav aria-label="Личный кабинет">{sidebar.map(([href, label, Icon], index) =>
        <Link key={href} href={href} aria-current={tab === ['funds', 'history', 'settings'][index] ? 'page' : undefined}><Icon size={18}/>{label}</Link>)}
        <button className="muted" onClick={() => { useDemo.getState().setProfile(null); router.push('/') }}><LogOut size={18}/>Выход</button>
      </nav>
    </aside>
    <div className="cabinet-content">{children}</div>
  </main>
}

const managePath = (id: string) => '/cabinet/fund/' + id

function Crumb({ fund, here }: { fund: Fund; here?: string }) {
  return <div className="crumb">
    <Link href="/cabinet">Мои сборы</Link><span>/</span>
    {here ? <><Link href={managePath(fund.id)}>{fund.title}</Link><span>/</span>{here}</> : fund.title}
  </div>
}

function Stat({ label, value, detail }: { label: string; value: React.ReactNode; detail?: string }) {
  return <div className="stat border-card"><span className="small muted">{label}</span><strong>{value}</strong>{detail && <span className="caption muted">{detail}</span>}</div>
}
function CabinetCard({ fund }: { fund: Fund }) {
  const active = fund.status === 'active'
  const done = fund.status === 'completed'
  return <article className="border-card cabinet-card">
    <FundImage fund={fund} />
    <div className="grid gap-2.5">
      <div className="row wrap gap-2"><Badge>{fund.occasion}</Badge><StatusBadge fund={fund}/></div>
      <h2 className="heading-3"><Link href={done ? fundraiserPath(fund.id) : active ? managePath(fund.id) : '/cabinet/status/' + fund.id}>{fund.title}</Link></h2>
      <p className="row wrap gap-2"><strong className="stat-amount">{money(total(fund))}</strong>{fund.goal ? <span className="muted">из {money(fund.goal)}</span> : null}</p>
      {fund.goal && <Progress value={percent(fund)} />}
      <div className="row between gap-3 small"><strong>{fund.goal ? percent(fund) + '%' : ''}</strong><span className="muted">{countLabel(count(fund))}{fund.end && !done ? ' · до ' + dateLabel(fund.end) : ''}</span></div>
    </div>
    <div className="grid justify-items-center gap-2">
      {done ? <ButtonLink href={fundraiserPath(fund.id)} size="sm" variant="outline">Итоговая страница</ButtonLink> :
        active ? <><ButtonLink href={managePath(fund.id)} size="sm">Управлять сбором</ButtonLink><ButtonLink href={fundraiserPath(fund.id)} size="sm" variant="ghost"><Eye size={16}/>Открыть страницу</ButtonLink></> :
          <ButtonLink href={'/cabinet/status/' + fund.id} variant="outline" size="sm">Посмотреть статус</ButtonLink>}
    </div>
  </article>
}

export function CabinetHome({ history = false }: { history?: boolean }) {
  const [tab, setTab] = useState('all')
  const funds = useDemo(state => state.funds)
  const ownIds = useDemo(state => state.ownIds)
  const hasDraft = useDemo(state => state.hasDraft)
  const draft = useDemo(state => state.draft)
  const draftStep = useDemo(state => state.draftStep)
  const receipts = useDemo(state => state.receipts)
  const mine = funds.filter(fund => ownIds.includes(fund.id))
  const completed = mine.filter(fund => fund.status === 'completed')
  const current = mine.filter(fund => fund.status !== 'completed')
  return <Cabinet tab={history ? 'history' : 'funds'}>
    <div className="row between wrap gap-3">
      <h1 className="heading-1">{history ? 'История' : 'Мои сборы'}</h1>
      {!history && (mine.length > 0 || hasDraft) && <ButtonLink href="/create"><Plus size={20}/>Создать сбор</ButtonLink>}
    </div>
    {history ? <>
      <p className="muted">Завершённые сборы и их итоговые страницы. Ссылки на итоговые страницы продолжают работать.</p>
      <div className="grid sm:grid-cols-3 gap-4">
        <Stat label="Завершённых сборов" value={completed.length} detail="С 2026 года"/>
        <Stat label="Собрано всего" value={money(completed.reduce((sum, fund) => sum + total(fund), 0))} detail="Переданы в НЖКЦ"/>
        <Stat label="Пожертвований" value={completed.reduce((sum, fund) => sum + count(fund), 0)} detail="От близких и друзей"/>
      </div>
      {completed.map(fund => <CabinetCard key={fund.id} fund={fund}/>)}
      {!completed.length && <p className="notice center muted">Завершённых сборов пока нет.</p>}
    </> : <>
      {!mine.length && !hasDraft ? <div className="empty-cabinet">
        <img className="cover max-w-[360px]" src={covers[1]} alt="" />
        <h2 className="heading-2">У вас пока нет сборов</h2>
        <p className="muted">Создайте личный сбор по любому поводу — день рождения, свадьба, забег — и предложите близким поддержать работу НЖКЦ.</p>
        <ButtonLink href="/create"><Plus size={20}/>Создать сбор</ButtonLink>
      </div> :
        <>
          {!!mine.length && <div className="tabs self-start">{[['all', 'Все', mine.length], ['active', 'Активные', current.length], ['completed', 'Завершённые', completed.length]].map(([value, label, number]) => <button type="button" key={value} aria-pressed={tab === value} onClick={() => setTab(String(value))}>{label} · {number}</button>)}</div>}
          {hasDraft && tab !== 'completed' && <div className="border-card row between wrap gap-4">
            <div className="grid gap-2"><Badge tone="gray">Черновик</Badge><strong>{draft.title || 'Новый сбор'}</strong></div>
            <ButtonLink href={draftStep > 1 ? '/create/' + draftStep : '/create'} variant="outline">Продолжить</ButtonLink>
          </div>}
          {tab !== 'completed' && !!current.length && <section className="grid gap-3"><h2 className="label muted">Активные</h2>{current.map(fund => <CabinetCard key={fund.id} fund={fund}/>)}</section>}
          {tab !== 'active' && !!completed.length && <section className="grid gap-3"><h2 className="label muted">Завершённые</h2>{completed.map(fund => <CabinetCard key={fund.id} fund={fund}/>)}</section>}
        </>}
      {!!receipts.length && <section className="grid gap-4">
        <h2 className="label muted">Мои пожертвования</h2>
        <Stat label="Пожертвовано на другие сборы" value={money(receipts.reduce((sum, receipt) => sum + receipt.amount, 0))} detail={'За всё время · ' + countLabel(receipts.length)}/>
        {receipts.map((receipt, index) => <div className="border-card row between wrap gap-3" key={index}><Link href={fundraiserPath(receipt.fundId)}>{funds.find(fund => fund.id === receipt.fundId)?.title ?? 'Сбор'}</Link><strong>{money(receipt.amount)}</strong></div>)}
      </section>}
    </>}
  </Cabinet>
}

export function SettingsPage() {
  const profile = useDemo(state => state.profile) ?? demoProfile
  const setProfile = useDemo(state => state.setProfile)
  const [saved, setSaved] = useState(false)
  return <Cabinet tab="settings"><h1 className="heading-1">Настройки</h1>
    <form className="grid gap-5 max-w-[610px]" onSubmit={event => {
      event.preventDefault()
      const values = new FormData(event.currentTarget)
      setProfile({ first: String(values.get('first')).trim(), last: String(values.get('last')).trim(), email: String(values.get('email')).trim() }); setSaved(true)
    }}>
      <div className="grid grid-cols-2 gap-4"><Field label="Имя" htmlFor="setting-first"><Input id="setting-first" name="first" defaultValue={profile.first} required/></Field>
        <Field label="Фамилия" htmlFor="setting-last"><Input id="setting-last" name="last" defaultValue={profile.last} required/></Field></div>
      <Field label="Почта" htmlFor="setting-email"><Input type="email" id="setting-email" name="email" defaultValue={profile.email} required/></Field>
      <div className="row gap-4"><Button type="submit">Сохранить изменения</Button>{saved && <span role="status">Изменения сохранены</span>}</div>
    </form>
  </Cabinet>
}

export function Manage({ fund }: { fund: Fund }) {
  const router = useRouter()
  const [modal, setModal] = useState<'share' | 'finish' | null>(null)
  const [thanks, setThanks] = useState('')
  const [publishThanks, setPublishThanks] = useState(true)
  const finish = useDemo(state => state.finish)
  const path = managePath(fund.id)
  const days = fund.end ? Math.max(0, differenceInCalendarDays(parseISO(fund.end), parseISO(today()))) : null
  return <Cabinet>
    <Crumb fund={fund}/>
    <div className="manage-lead">
      <div className="grid gap-2.5"><div className="row wrap gap-2"><Badge>{fund.occasion}</Badge><StatusBadge fund={fund}/></div>
        <h1 className="heading-1">{fund.title}</h1><p className="small muted">Опубликован {dateLabel(fund.published)}{fund.end ? ' · завершится ' + dateLabel(fund.end) : ''}</p></div>
      <div className="row wrap gap-3">
        <ButtonLink href={fundraiserPath(fund.id)} variant="outline" size="sm"><Eye size={18}/>Открыть страницу</ButtonLink>
        {fund.status === 'active' && <ButtonLink href={path + '/edit'} variant="outline" size="sm"><Pencil size={17}/>Редактировать</ButtonLink>}
      </div>
    </div>
    <div className="manage-overview">
      <FundImage fund={fund}/>
      <div className="grid grid-cols-2 gap-4">
        <Stat label="Собрано" value={money(total(fund))} detail={fund.goal ? percent(fund) + '% от цели' : undefined}/>
        <Stat label="Цель" value={fund.goal ? money(fund.goal) : 'Без суммы'} detail={fund.goal ? 'Осталось собрать ' + money(Math.max(0, fund.goal - total(fund))) : undefined}/>
        <Stat label="Пожертвований" value={count(fund)} detail={fund.donations[0] ? 'Последнее ' + dateLabel(fund.donations[0].date) : undefined}/>
        <Stat label="Осталось" value={days === null ? 'Без срока' : days + ' дн.'} detail={fund.end ? 'До ' + dateLabel(fund.end) : undefined}/>
        {fund.goal && <div className="notice col-span-2 grid gap-2 border-0">
          <div className="row between small font-semibold"><span>{money(total(fund))} из {money(fund.goal)}</span><span>{percent(fund)}%</span></div>
          <Progress value={percent(fund)}/>
        </div>}
      </div>
    </div>
    {fund.status === 'active' && <section className="grid gap-6">
      <h2 className="heading-2">Быстрые действия</h2>
      <div className="quick-grid">
        <button className="quick-card border-card" aria-label="Поделиться сбором" onClick={() => setModal('share')}><span className="support-icon"><img src="/figma/d430786a21e12552.svg" alt=""/></span><strong>Поделиться сбором</strong><p className="small muted">Ссылка, карточка для соцсетей или страница сбора</p></button>
        <Link className="quick-card border-card" href={path + '/update'}><span className="support-icon"><img src="/figma/cc4cab25ef6c9d6c.svg" alt=""/></span><strong>Обновить историю</strong><p className="small muted">Расскажите поддержавшим, как идёт сбор</p></Link>
        <button className="quick-card border-card" aria-label="Завершить сбор" onClick={() => setModal('finish')}><span className="support-icon"><img src="/figma/1f185d0ec6f99bcc.svg" alt=""/></span><strong>Завершить сбор</strong><p className="small muted">Подвести итоги и поблагодарить участников</p></button>
      </div>
    </section>}
    <section className="grid gap-4">
      <div className="row between wrap gap-3"><h2 className="heading-2">Последние пожертвования</h2><ButtonLink href={path + '/stats'} variant="ghost" size="sm">Вся статистика<ArrowRight size={18}/></ButtonLink></div>
      <Donors donations={fund.donations.slice(0,3)}/>
    </section>
    <ShareModal fund={fund} open={modal === 'share'} close={() => setModal(null)} />
    <Modal title="Завершить сбор?" description="После завершения пожертвования больше не принимаются, а страница станет итоговой. Это действие нельзя отменить."
      open={modal === 'finish'} onOpenChange={open => { if (!open) setModal(null) }}>
      <div className="grid grid-cols-3 gap-3">
        <div className="notice p-3"><p className="caption muted">Собрано</p><strong>{money(total(fund))}</strong></div>
        <div className="notice p-3"><p className="caption muted">До цели</p><strong>{fund.goal ? money(Math.max(0, fund.goal - total(fund))) : '—'}</strong></div>
        <div className="notice p-3"><p className="caption muted">Пожертвований</p><strong>{count(fund)}</strong></div>
      </div>
      <Field label="Благодарность участникам" htmlFor="thanks" hint="Появится на итоговой странице сбора"><Textarea id="thanks" placeholder="Напишите слова благодарности" value={thanks} onChange={event => setThanks(event.target.value)} maxLength={1000}/></Field>
      <label className="check-label"><input type="checkbox" checked={publishThanks} onChange={event => setPublishThanks(event.target.checked)}/>Опубликовать итоги на странице сбора</label>
      <div className="row wrap justify-end gap-3"><Button variant="outline" onClick={() => setModal(null)}>Отмена</Button>
        <Button onClick={() => { finish(fund.id, publishThanks ? thanks : '', publishThanks); router.push(fundraiserPath(fund.id)) }}><Flag size={18}/>Завершить сбор</Button></div>
    </Modal>
  </Cabinet>
}

export function Statistics({ fund }: { fund: Fund }) {
  const [range, setRange] = useState(0)
  const dates = range === 0 ? ['08–14.09', '15–21.09', '22–28.09', '29.09–05.10', '06–12.10', '13–19.10', '20–26.10', '27.10–02.11', '03–09.11', '10–16.11'] : range === 7 ? ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'] : ['1-я неделя','2-я неделя','3-я неделя','4-я неделя']
  const relevant = fund.donations.filter(donation => !range || differenceInCalendarDays(parseISO(today()), parseISO(donation.date)) < range)
  const sum = relevant.reduce((result, item) => result + item.amount, 0) + (!range ? (fund.baseAmount ?? 0) : 0)
  const quantity = relevant.length + (!range ? (fund.baseCount ?? 0) : 0)
  const weekly = dates.map((_, i) => {
    if (fund.id === demoId && !range) return i === 0 ? 700 : i === 1 ? 800 : i === dates.length - 1 ? total(fund) - 1500 : 0
    if (!range) return i === dates.length - 1 ? sum : 0
    return relevant.filter(donation => {
      const age = differenceInCalendarDays(parseISO(today()), parseISO(donation.date))
      return i === dates.length - 1 - Math.min(dates.length - 1, range === 7 ? age : Math.floor(age / 7))
    }).reduce((result, item) => result + item.amount, 0)
  })
  const max = Math.max(1, ...weekly)
  return <Cabinet>
    <Crumb fund={fund} here="Статистика"/>
    <div className="row between wrap gap-3"><h1 className="heading-1">Статистика</h1>
      <div className="tabs">{[[7, '7 дней'], [30, '30 дней'], [0, 'Весь сбор']].map(([value, label]) => <button key={value} aria-pressed={range === value} onClick={() => setRange(Number(value))}>{label}</button>)}</div></div>
    <div className="stats-grid">
      <Stat label="Собрано" value={money(sum)} detail={fund.goal ? Math.round(100 * sum / fund.goal) + '% от цели ' + money(fund.goal) : undefined}/>
      <Stat label="Пожертвований" value={quantity} detail={relevant.filter(item => item.name === 'Анонимно').length + ' анонимно'}/>
      <Stat label="Средний вклад" value={money(quantity ? sum / quantity : 0)} detail={relevant.length ? 'От ' + money(Math.min(...relevant.map(item => item.amount))) + ' до ' + money(Math.max(...relevant.map(item => item.amount))) : undefined}/>
      <Stat label="Просмотры страницы" value={fund.id === demoId ? (range === 0 ? 248 : range === 30 ? 91 : 18) : '—'} detail={'С ' + dateLabel(fund.published)}/>
    </div>
    <section className="border-card grid gap-5">
      <div className="row between"><h2 className="heading-3">{range === 7 ? 'Пожертвования по дням' : 'Пожертвования по неделям'}</h2><span className="caption muted">сумма, ₽</span></div>
      <div className="chart">{dates.map((label, index) => <div key={label} className="chart-column">
        <div className="chart-bar" style={{ height: weekly[index] ? Math.max(12, weekly[index] / max * 150) : 4, background: weekly[index] ? '#002d46' : '#dbedf8' }}>
          {!!weekly[index] && <strong>{money(weekly[index])}</strong>}
        </div><span className="caption muted">{label}</span>
      </div>)}</div>
    </section>
    {fund.id === demoId && <section className="border-card grid gap-3"><h2 className="heading-3">Откуда переходят на страницу</h2>
      {([['Ссылка в мессенджере', 58], ['Социальные сети', 31], ['Прямой переход', 11]] as const).map(([label, value]) => <div className="grid gap-1.5" key={label}>
        <div className="row between small"><span>{label}</span><strong>{value}%</strong></div><Progress value={value}/>
      </div>)}
      <p className="caption muted">Данные о донорах обезличены: статистика не показывает, кто именно перешёл по ссылке.</p>
    </section>}
  </Cabinet>
}

export function EditFund({ fund }: { fund: Fund }) {
  const router = useRouter()
  const saveFund = useDemo(state => state.saveFund)
  const [title, setTitle] = useState(fund.title)
  const [story, setStory] = useState(fund.story)
  const [cover, setCover] = useState(fund.cover)
  const [goal, setGoal] = useState(fund.goal ? money(fund.goal) : '')
  const [end, setEnd] = useState(fund.end)
  const [error, setError] = useState('')
  return <Cabinet>
    <Crumb fund={fund} here="Редактирование"/>
    <h1 className="heading-1">Редактирование страницы</h1>
    <div className="alert"><Info size={20}/><div><strong>Что проходит повторную проверку</strong><p>Изменения в истории и обложке снова пройдут автоматическую проверку. Цель и дата окончания меняются сразу.</p></div></div>
    <form className="grid gap-6 max-w-[722px]" onSubmit={event => {
      event.preventDefault()
      if (!title.trim() || !story.trim()) { setError('Заполните название и историю'); return }
      if (goal.trim() && (!Number.isInteger(numberFrom(goal)) || numberFrom(goal) < 100)) { setError('Укажите цель от 100 ₽'); return }
      saveFund(fund.id, { title: title.trim(), story: story.trim(), cover, goal, goalType: goal.trim() ? 'fixed' : 'open', end })
      router.push(managePath(fund.id))
    }}>
      {error && <p className="field-error" role="alert">{error}</p>}
      <Field label="Название сбора" htmlFor="edit-title" required hint={title.length + ' / 100'}><Input id="edit-title" value={title} onChange={event => setTitle(event.target.value)} maxLength={100} required/></Field>
      <Field label="История" htmlFor="edit-story" required hint={story.length + ' / 2000'}><Textarea id="edit-story" value={story} onChange={event => setStory(event.target.value)} maxLength={2000} required/></Field>
      <div className="field"><span className="label">Обложка</span><div className="cover-grid">{[...new Set([cover, ...covers.slice(0,3)])].slice(0,3).map((item, index) => <button type="button" key={item} className="cover-option" aria-label={'Обложка ' + (index + 1)} aria-pressed={cover === item} onClick={() => setCover(item)}><img src={item} alt=""/></button>)}</div></div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Цель сбора" htmlFor="edit-goal"><Input id="edit-goal" value={goal} inputMode="numeric" onChange={event => setGoal(event.target.value)} placeholder="Без фиксированной суммы"/></Field>
        <DateField value={end} change={setEnd}/>
      </div>
      <div className="row wrap gap-4"><ButtonLink href={managePath(fund.id)} variant="outline">Отмена</ButtonLink><Button type="submit">Сохранить изменения</Button></div>
    </form>
  </Cabinet>
}

export function UpdateFund({ fund }: { fund: Fund }) {
  const router = useRouter()
  const addUpdate = useDemo(state => state.addUpdate)
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [preview, setPreview] = useState(false)
  const [showProgress, setShowProgress] = useState(false)
  const [pinned, setPinned] = useState(false)
  const valid = Boolean(title.trim() && text.trim())
  const publish = () => {
    if (!valid) return
    addUpdate(fund.id, {
      title: title.trim(), text: text.trim(), pinned,
      progress: showProgress ? { amount: total(fund), goal: fund.goal } : undefined,
    })
    router.push(managePath(fund.id))
  }
  return <Cabinet>
    <Crumb fund={fund} here={preview ? 'Предпросмотр обновления' : 'Обновление'}/>
    <div className="grid gap-2"><h1 className="heading-1">{preview ? 'Предпросмотр обновления' : 'Обновить историю'}</h1><p className="muted">Расскажите поддержавшим, как идёт сбор. Обновление появится на странице сбора в блоке «Новости».</p></div>
    <div className="grid gap-6 max-w-[722px]">
      {preview ? <div className="border-card grid gap-4"><div className="row between"><h2 className="heading-2">{title}</h2>{pinned && <Badge>Закреплено</Badge>}</div><p className="whitespace-pre-wrap">{text}</p>{showProgress && <><strong>{money(total(fund))}{fund.goal ? ' из ' + money(fund.goal) : ''}</strong><Progress value={percent(fund)}/></>}</div> :
        <>
          <Field label="Заголовок обновления" htmlFor="update-title" required hint={title.length + ' / 80'}><Input id="update-title" placeholder="Введите заголовок" value={title} onChange={event => setTitle(event.target.value)} maxLength={80}/></Field>
          <Field label="Текст" htmlFor="update-text" required hint={text.length + ' / 1000'}><Textarea id="update-text" placeholder="Расскажите, как идёт сбор" value={text} onChange={event => setText(event.target.value)} maxLength={1000}/></Field>
          <div className="grid gap-3"><label className="check-label"><input type="checkbox" checked={showProgress} onChange={event => setShowProgress(event.target.checked)}/>Показать текущий прогресс сбора</label>
            <label className="check-label"><input type="checkbox" checked={pinned} onChange={event => setPinned(event.target.checked)}/>Закрепить обновление вверху страницы</label></div>
          <div className="alert"><Sparkles size={20}/>Хорошее обновление — короткое: что уже получилось, сколько осталось и как ещё можно помочь.</div>
        </>}
      <div className="row wrap gap-4"><Button variant="outline" disabled={!valid} onClick={() => setPreview(!preview)}>{preview ? 'Вернуться к редактированию' : <><Eye size={18}/>Предпросмотр</>}</Button><Button onClick={publish} disabled={!valid}>Опубликовать обновление</Button></div>
    </div>
  </Cabinet>
}
