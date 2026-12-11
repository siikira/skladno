'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Check } from 'lucide-react'
import { ButtonLink, cn } from './primitives'
import { initials, useDemo } from '../model'

const navigation = [
  ['Сайт НЖКЦ', 'https://crisis-center.ru/'], ['О проекте', '/about'],
  ['Сборы', '/sbory'], ['Отчёты', '/reports'], ['Контакты', '/contacts'],
]

export function Brand() {
  return <Link href="/" className="brand" aria-label="Складно — главная">
    складн<img src="/figma/580d2c437d4d4ec6.svg" width="20" height="20" alt="о" />
  </Link>
}
export function Avatar({ name }: { name: string }) {
  return <span className="avatar">{initials(name) || '—'}</span>
}
export function Header() {
  const profile = useDemo(state => state.profile)
  const path = usePathname()
  return <header className="site-header">
    <Brand />
    <nav aria-label="Основная навигация">
      {navigation.map(([text, href]) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{text}</Link>)}
    </nav>
    {profile ? <Link href="/cabinet" aria-label={profile.first} className="row gap-2.5 font-medium">
      <Avatar name={profile.first + ' ' + profile.last} />{profile.first}
    </Link> : <ButtonLink href="/login" size="sm" variant="outline">Войти</ButtonLink>}
  </header>
}

export function Footer() {
  return <footer className="site-footer">
    <div><Brand /><p className="small muted">Платформа личных благотворительных сборов в пользу Нижегородского женского кризисного центра</p></div>
    <nav aria-label="Навигация в подвале">{navigation.map(([text, href]) => <Link key={href} href={href}>{text}</Link>)}</nav>
    <div className="footer-contacts">
      <a href="mailto:info@crisis-center.ru">INFO@CRISIS-CENTER.RU</a>
      <a href="tel:+79202538432">+7 (920) 253-84-32</a>
    </div>
    <ButtonLink href="/cabinet" size="sm" variant="outline">Личный кабинет</ButtonLink>
  </footer>
}

export function Shell({ children, footer = false }: { children: React.ReactNode; footer?: boolean }) {
  return <div className="site-shell"><Header />{children}{footer && <Footer />}</div>
}

export function Back({ href, children = 'Назад', close = false }: {
  href: string; children?: React.ReactNode; close?: boolean
}) {
  return <Link className="back" href={href} aria-label={close ? 'Закрыть создание сбора' : undefined}>
    {close ? <img src="/figma/9ada3d6ba8fc635f.svg" alt="" /> : <><img src="/figma/57935f975f13fe5d.svg" alt="" />{children}</>}
  </Link>
}

export function Stepper({ step, jump }: { step: number; jump?: (step: number) => void }) {
  const steps = [<>Основная<br />информация</>, 'История', 'Оформление', 'Проверка и отправка']
  return <ol className="stepper" aria-label="Этапы создания сбора">
    {steps.map((label, i) => {
      const number = i + 1
      const done = number < step
      return <li key={number} aria-current={number === step ? 'step' : undefined} className={cn(done && 'step-done', number === step && 'step-current')}>
        <span className="step-circle">{done ? <Check size={16} /> : number}</span>
        {jump && done ? <button type="button" onClick={() => jump(number)}>{label}</button> : <span>{label}</span>}
      </li>
    })}
  </ol>
}

export function Field({ label, required, hint, error, children, htmlFor }: {
  label: React.ReactNode; required?: boolean; hint?: React.ReactNode; error?: string; children: React.ReactNode; htmlFor?: string
}) {
  return <div className="field">
    <label htmlFor={htmlFor}>{label}{required && <> <span className="required">*</span></>}</label>
    {children}
    {error ? <p className="field-error" role="alert">{error}</p> : hint && <p className="caption muted">{hint}</p>}
  </div>
}
export function Badge({ children, tone = 'blue' }: { children: React.ReactNode; tone?: string }) {
  return <span className={'badge badge-' + tone}>{children}</span>
}

export function Progress({ value }: { value: number }) {
  return <div className="progress" role="progressbar" aria-label="Прогресс сбора" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.min(100, value)}>
    <div style={{ width: Math.min(100, value) + '%' }} />
  </div>
}

