'use client'

import { useState } from 'react'
import { Button, Input, Modal, Textarea } from '../ui/primitives'
import { Badge, Field } from '../ui/site'

export function ContactForm() {
  const [length, setLength] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  return <form className="grid gap-5 w-full" onSubmit={event => {
    event.preventDefault()
    setSubmitted(true)
  }}>
    <div className="grid grid-cols-2 gap-4">
      <Field label="Имя" htmlFor="contact-name"><Input id="contact-name" placeholder="Как к вам обращаться" maxLength={80}/></Field>
      <Field label="Почта" htmlFor="contact-email"><Input id="contact-email" type="email" placeholder="you@example.com" required/></Field>
    </div>
    <Field label="Тема" htmlFor="contact-topic"><select className="input" id="contact-topic" defaultValue=""><option value="">Выберите тему</option><option>Вопрос о сборе</option><option>Сотрудничество</option><option>Другой вопрос</option></select></Field>
    <Field label="Сообщение" required htmlFor="contact-message" hint={length + ' / 1000'}><Textarea id="contact-message" placeholder="Опишите вопрос" required maxLength={1000} onChange={event => setLength(event.target.value.length)}/></Field>
    <label className="check-label"><input type="checkbox" required/>Соглашаюсь на обработку персональных данных</label>
    <Button type="submit" className="justify-self-start">Отправить сообщение</Button>
    {submitted && <p role="status" className="alert">Форма заполнена. Отправка сообщений в демо отключена.</p>}
  </form>
}

const questions = [
  ['Куда идут деньги?', 'Все пожертвования поступают Нижегородскому женскому кризисному центру. Организатор сбора не получает средства на свой счёт.'],
  ['Можно ли пожертвовать анонимно?', 'Да. На шаге выбора суммы отметьте «Пожертвовать анонимно». В списке поддержавших будет указано «Анонимно».'],
  ['Сколько длится проверка сбора?', 'Обычно не более пяти минут. Статус виден в личном кабинете.'],
  ['Можно ли завершить сбор раньше срока?', 'Да. Откройте панель управления сбором и нажмите «Завершить сбор». Страница с итогами останется доступна по ссылке.'],
]

export function Faq() {
  return <div className="grid gap-3 w-[833.6px] shrink-0">
    {questions.map(([question, answer], index) => <details key={question} className="faq-item" open={index === 0 ? true : undefined}>
      <summary><span>{question}</span><img src="/figma/58dc1509ea46b073.svg" alt=""/></summary>
      <p className="muted mt-2.5">{answer}</p>
    </details>)}
  </div>
}

const reports = [
  ['2026', 'Отчёт платформы «Складно» за III квартал 2026 года', '1,2 МБ · 05.10.2026', 'Отчёт платформы'],
  ['2026', 'Годовой отчёт о деятельности НЖКЦ за 2025 год', '8,6 МБ · 15.04.2026', 'Годовой отчёт'],
  ['2026', 'Финансовый отчёт НЖКЦ за 2025 год', '0,9 МБ · 15.04.2026', 'Финансовый отчёт'],
  ['2026', 'Отчёт о деятельности НКО в Минюст России за 2025 год', '0,4 МБ · 31.03.2026', 'Отчёт в Минюст'],
  ['2025', 'Годовой отчёт о деятельности НЖКЦ за 2024 год', '7,9 МБ · 14.04.2025', 'Годовой отчёт'],
]

export function ReportDocuments() {
  const [year, setYear] = useState('Все')
  const [document, setDocument] = useState('')
  return <section className="surface grid gap-6 w-full">
    <div className="row between gap-4"><h2 className="heading-1">Документы</h2>
      <div className="tabs">{['Все','2026','2025','2024'].map(label => <button type="button" key={label} aria-pressed={year === label} onClick={() => setYear(label)}>{label}</button>)}</div></div>
    <div className="report-list">{reports.filter(([date]) => year === 'Все' || year === date).map(([, title, detail, kind]) =>
      <article key={title} className="row gap-5">
        <span className="support-icon"><img src="/figma/a1249be0ed9c2751.svg" alt=""/></span>
        <div className="grow grid gap-1"><h3 className="heading-3">{title}</h3><p className="caption muted">PDF · {detail}</p></div>
        <Badge>{kind}</Badge><Button size="sm" variant="outline" onClick={() => setDocument(title)}><img src="/figma/1cb9286ffd89799a.svg" alt=""/>Скачать</Button>
      </article>)}{year === '2024' && <p className="p-6 muted">В демо нет документов за 2024 год.</p>}</div>
    <Modal title={document} description="Файл показан в демонстрационном списке. Официальные отчёты доступны на сайте НЖКЦ." open={!!document} onOpenChange={open => { if (!open) setDocument('') }}>
      <a className="button button-outline button-small justify-self-start" href="https://crisis-center.ru/">Открыть сайт НЖКЦ</a>
    </Modal>
  </section>
}
