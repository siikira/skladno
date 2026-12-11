'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, Eye, ShieldAlert } from 'lucide-react'
import { Button, ButtonLink, Modal, Textarea } from './ui/primitives'
import { Back, Badge, Field } from './ui/site'
import { FundImage, StatusBadge } from './funds'
import { fundraiserPath, useDemo, type Fund, type Status } from './model'

export function Admin() {
  const router = useRouter()
  const funds = useDemo(state => state.funds)
  const setStatus = useDemo(state => state.setStatus)
  const [tab, setTab] = useState('review')
  const [action, setAction] = useState<{ fund: Fund; status: Status } | null>(null)
  const [reason, setReason] = useState('')
  const queue = funds.filter(fund => fund.status === 'review')
  const selected = tab === 'all' ? funds : funds.filter(fund => fund.status === tab)

  const begin = (fund: Fund, status: Status) => {
    setReason('')
    setAction({ fund, status })
  }
  return <main className="surface grid gap-7">
    <Back href="/cabinet">В личный кабинет</Back>
    <div className="grid gap-2"><div className="row wrap gap-3"><h1 className="heading-1">Модерация сборов</h1><Badge>Демо</Badge></div>
      <p className="muted">Откройте заявку, проверьте страницу и выберите решение.</p></div>
    <div className="tabs justify-self-start">{[['review','На проверке · ' + queue.length], ['all','Все сборы'], ['blocked','Заблокированные']].map(([value, label]) => <button key={value} aria-pressed={tab === value} onClick={() => setTab(value)}>{label}</button>)}</div>
    {!selected.length && <p className="notice muted">В этом разделе пока нет сборов.</p>}
    <div className="grid gap-4">{selected.map(fund => <article key={fund.id} className="border-card admin-card">
      <FundImage fund={fund} className="max-w-[165px]"/>
      <div className="grid gap-2"><div className="row wrap gap-2"><Badge>{fund.occasion}</Badge><StatusBadge fund={fund}/></div><h2 className="heading-3">{fund.title}</h2><p className="small muted">{fund.author}</p></div>
      <div className="row wrap gap-2">
        {fund.status !== 'blocked' && <ButtonLink href={fundraiserPath(fund.id)} variant="outline" size="sm"><Eye size={16}/>Проверить страницу</ButtonLink>}
        {fund.status === 'review' && <>
          <Button size="sm" onClick={() => { setStatus(fund.id, 'active'); router.push('/cabinet/status/' + fund.id) }}><Check size={17}/>Опубликовать</Button>
          <Button size="sm" variant="subtle" onClick={() => begin(fund, 'changes')}>На исправление</Button>
        </>}
        {fund.status === 'blocked' ? <Button size="sm" variant="outline" onClick={() => { setStatus(fund.id, 'review'); setTab('review') }}>Вернуть на проверку</Button> :
          fund.status !== 'completed' && <Button size="sm" variant="ghost" onClick={() => begin(fund, 'blocked')}><ShieldAlert size={17}/>Заблокировать</Button>}
      </div>
    </article>)}</div>
    <Modal title={action?.status === 'changes' ? 'Вернуть на исправление?' : 'Заблокировать сбор?'}
      description={action?.fund.title} open={!!action} onOpenChange={open => { if (!open) setAction(null) }}>
      <Field label="Причина" htmlFor="moderation-reason"><Textarea id="moderation-reason" value={reason} onChange={event => setReason(event.target.value)} maxLength={500} placeholder="Что нужно исправить?" /></Field>
      <div className="row wrap justify-end gap-3">
        <Button variant="outline" onClick={() => setAction(null)}>Отмена</Button>
        <Button variant={action?.status === 'blocked' ? 'danger' : 'primary'} disabled={!reason.trim()} onClick={() => {
          if (!action) return
          setStatus(action.fund.id, action.status, reason.trim())
          setAction(null)
          router.push('/cabinet/status/' + action.fund.id)
        }}>{action?.status === 'changes' ? 'Отправить на исправление' : 'Заблокировать'}</Button>
      </div>
    </Modal>
  </main>
}
