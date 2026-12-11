'use client'

import { Suspense, useEffect, useRef, useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import Home from './views/home'
import About from './views/about'
import Reports from './views/reports'
import Contacts from './views/contacts'
import { Admin } from './admin'
import { CabinetHome, EditFund, Manage, SettingsPage, Statistics, UpdateFund } from './cabinet'
import { Catalog, Donate, FundPage, PaymentResult } from './funds'
import { AccountForm, ReviewStatus, Wizard } from './wizard'
import { useDemo } from './model'
import { ButtonLink } from './ui/primitives'
import { Shell } from './ui/site'

const staticPages = { '/': Home, '/about': About, '/reports': Reports, '/contacts': Contacts }

function StaticPage({ View }: { View: () => React.JSX.Element }) {
  const container = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(1)
  useEffect(() => {
    const element = container.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setZoom(Math.min(1, entry.contentRect.width / 1440)))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <div ref={container}><div className="figma-static" style={{ zoom }}><View/></div></div>
}

function Missing() {
  return <main className="surface grid gap-5 justify-items-start"><h1 className="heading-1">Страница недоступна</h1><p className="muted">Сбор, созданный в демо, доступен в текущей сессии.</p><ButtonLink href="/sbory">Все сборы</ButtonLink></main>
}

function AuthRoute({ login }: { login: boolean }) {
  const raw = useSearchParams().get('next')
  const next = raw && /^\/create(?:\/[1-4])?$/.test(raw) ? raw : '/cabinet'
  return <AccountForm login={login} after={next}/>
}

function CreateRoute({ step, path }: { step: number; path: string }) {
  const profile = useDemo(state => state.profile)
  return profile ? <Wizard step={step} /> : <AccountForm after={path} />
}

export function Platform() {
  const path = usePathname()
  const profile = useDemo(state => state.profile)
  const funds = useDemo(state => state.funds)
  const View = staticPages[path as keyof typeof staticPages]
  if (View) return <StaticPage key={path} View={View}/>
  const [section, id, action, mode] = path.split('/').filter(Boolean)
  let screen: React.ReactNode
  let footer = false
  if (path === '/login' || path === '/register') {
    screen = <Suspense fallback={<AccountForm login={path === '/login'} />}><AuthRoute login={path === '/login'}/></Suspense>
  } else if (section === 'create') {
    const step = Math.min(4, Math.max(1, Number(id) || 1))
    screen = <CreateRoute step={step} path={path}/>
  } else if (path === '/sbory') {
    screen = <Catalog />
    footer = true
  } else if (section === 'sbor') {
    const fund = funds.find(item => item.id === id)
    if (!fund) screen = <Missing/>
    else if (action === 'donate') screen = <Donate fund={fund}/>
    else if (action === 'payment' || action === 'failed' || action === 'thanks') screen = <PaymentResult fund={fund} phase={action}/>
    else {
      footer = true
      screen = <FundPage fund={fund}/>
    }
  } else if (section === 'cabinet') {
    const fund = funds.find(item => item.id === action)
    if (id === 'status' && fund) screen = <ReviewStatus fund={fund}/>
    else if (!profile) screen = <AccountForm login/>
    else if (!id) screen = <CabinetHome/>
    else if (id === 'history') screen = <CabinetHome history/>
    else if (id === 'settings') screen = <SettingsPage/>
    else if (id === 'fund' && fund) screen = mode === 'stats' ? <Statistics fund={fund}/> :
      mode === 'edit' ? <EditFund fund={fund}/> : mode === 'update' ? <UpdateFund fund={fund}/> : <Manage fund={fund}/>
    else screen = <Missing/>
  } else if (path === '/admin') screen = <Admin/>
  else screen = <Missing/>
  return <Shell key={path} footer={footer}>{screen}</Shell>
}
