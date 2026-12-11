import { create } from 'zustand'
import { format } from 'date-fns'
import type { StoryExample } from './story-examples'

export const occasions = [
  'День рождения', 'Свадьба', 'Юбилей', 'День рождения ребёнка',
  'Память о близком', 'Праздник', 'Спортивное событие', 'Другой повод',
] as const

export const covers = [
  '7b7629504b871c18', '8e364909c2d4c4cc', '25f82e4830d89dca',
  '5290b84831ff8599', 'dbe2121c69a7aa23', '032a56c9a0d00071',
  '176d63bb2e1add55', '86ddf60aa7bbe1ef', '77c321f8a1a0e413',
].map(file => '/figma/' + file + '.png')

export const exampleStory = 'В этом году я хочу отметить день рождения по-особенному. Обычно в этот день мы ждём тёплых слов, внимания и подарков. Но в этот раз я решила отказаться от привычных подарков в пользу чего-то гораздо более важного.\n\nЯ прошу вас вместо цветов и сувениров поддержать работу Нижегородского женского кризисного центра. Для меня это возможность разделить радость своего праздника с теми, кому сейчас нужна помощь и защита.\n\nПерейдите по ссылке и выберите комфортную сумму — каждый вклад складывается в большое общее дело.'

export const money = (amount: number) => new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(amount) + ' ₽'
export const numberFrom = (text: string) => Number(text.replace(/[\s₽]/g, ''))
export const dateLabel = (date: string) => date ? format(new Date(date + 'T12:00:00'), 'dd.MM.yyyy') : ''
export const initials = (name: string) => name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase()

export type Profile = { first: string; last: string; email: string }
export type Draft = { occasion: string; title: string; goalType: '' | 'fixed' | 'open'; goal: string; story: string; cover: string; end: string }
export type Donation = { id: string; name: string; note: string; amount: number; date: string }
export type FundUpdate = { title: string; text: string; pinned: boolean; progress?: { amount: number; goal: number | null } }
export type Status = 'review' | 'changes' | 'active' | 'completed' | 'blocked'
export type Fund = Omit<Draft, 'goal' | 'goalType'> & {
  id: string; author: string; goalType: Exclude<Draft['goalType'], ''>; goal: number | null; status: Status; published: string; finished?: string
  donations: Donation[]; baseAmount?: number; baseCount?: number; thankYou?: string; reason?: string
  updates?: FundUpdate[]; showResults?: boolean
}
export type Payment = { fundId: string; amount: number; name: string; note: string; paid?: boolean }

export const demoProfile = { first: 'Анна', last: 'Солдатова', email: 'anna.soldatova@mail.ru' }

const blankDraft = (): Draft => ({
  occasion: '', title: '', goalType: '', goal: '', story: '', cover: '', end: '',
})

const demoDonations = [
  { id: 'demo-1', name: 'Света', note: 'Спасибо за инициативу!', amount: 500, date: '2026-09-19' },
  { id: 'demo-2', name: 'Анонимно', note: '', amount: 300, date: '2026-09-18' },
  { id: 'demo-3', name: 'Мария Н.', note: 'С днём рождения!', amount: 400, date: '2026-09-12' },
  { id: 'demo-4', name: 'Даня', note: '', amount: 300, date: '2026-09-11' },
]

export const demoId = 'moy-den-rozhdeniya'
export const springId = 'vesenniy-sbor'

function sample(id: string, title: string, occasion: string, author: string, cover: string, goal: number, amount: number, end: string, status: Status = 'active'): Fund {
  return { id, title, occasion, author, cover, goal, end, status, goalType: 'fixed', story: 'Я хочу разделить этот день с близкими и поддержать работу Нижегородского женского кризисного центра. Спасибо, что помогаете вместе со мной!', published: '2026-09-10', donations: [], baseAmount: amount, baseCount: Math.round(amount / 700), finished: status === 'completed' ? end : undefined }
}

export const seed: Fund[] = [
  {
    id: demoId, title: 'Мой день рождения — помощь женщинам', occasion: occasions[0],
    goalType: 'fixed', goal: 6000, end: '2026-12-13', author: 'Анна Солдатова',
    status: 'active', published: '2026-09-10', cover: covers[4], story: exampleStory, donations: demoDonations,
  },
  sample('svadba', 'Вместо цветов на нашу свадьбу', occasions[1], 'Екатерина и Илья Орловы', covers[1], 30000, 18400, '2026-11-30'),
  sample('sport', 'Бежим за тех, кому нужна поддержка', occasions[6], 'Ольга Ковалёва', covers[6], 15000, 12750, '2026-11-20'),
  sample('pamyat', 'В память о маме', occasions[4], 'Дмитрий Волков', covers[0], 20000, 9000, ''),
  sample('yubiley', 'Юбилей с добрым сердцем', occasions[2], 'Наталья Белова', covers[2], 50000, 32000, '2027-01-15'),
  sample('novy-god', 'Новогодний сбор друзей', occasions[5], 'Мария Иванова', covers[5], 25000, 25000, '2026-01-10', 'completed'),
]

export const total = (fund: Fund) => (fund.baseAmount ?? 0) + fund.donations.reduce((acc, donation) => acc + donation.amount, 0)
export const count = (fund: Fund) => (fund.baseCount ?? 0) + fund.donations.length
export const percent = (fund: Fund) => fund.goal ? Math.round(100 * total(fund) / fund.goal) : 0
export const fundraiserPath = (id: string) => '/sbor/' + id
export const today = () => format(new Date(), 'yyyy-MM-dd')

type State = {
  enableDemo: () => void
  profile: Profile | null
  setProfile: (profile: Profile | null) => void
  draft: Draft
  draftStep: number
  storyExample: StoryExample | null
  setStoryExample: (example: StoryExample) => void
  hasDraft: boolean
  editing: string | null
  saveDraft: (draft: Draft, step: number) => void
  saveFund: (id: string, draft: Partial<Omit<Draft, 'goalType'> & Pick<Fund, 'goalType'>>) => void
  startEdit: (fund: Fund) => void
  resetDraft: () => void
  submit: () => string
  funds: Fund[]
  ownIds: string[]
  setStatus: (id: string, status: Status, reason?: string) => void
  finish: (id: string, thanks: string, publishResults: boolean) => void
  addUpdate: (id: string, update: FundUpdate) => void
  payment: Payment | null
  setPayment: (payment: Payment) => void
  pay: () => boolean
  receipts: Payment[]
}

export const useDemo = create<State>((set, get) => ({
  enableDemo: () => set(state => {
    const spring = { ...sample(springId, 'Весенний сбор к 8 Марта', 'Праздник', 'Анна Солдатова', covers[3], 10000, 10000, '2026-03-08', 'completed'), baseCount: 27 }
    return {
      profile: demoProfile,
      ownIds: [...new Set([demoId, springId, ...state.ownIds])],
      funds: state.funds.some(fund => fund.id === springId) ? state.funds : [...state.funds, spring],
    }
  }),
  profile: null,
  setProfile: profile => set({ profile }),
  draft: blankDraft(),
  draftStep: 1,
  storyExample: null,
  setStoryExample: storyExample => set({ storyExample }),
  hasDraft: false,
  editing: null,
  saveDraft: (draft, draftStep) => set({ draft, draftStep, hasDraft: true }),
  saveFund: (id, { goal, ...draft }) => set(state => ({
    funds: state.funds.map(fund => fund.id === id ? { ...fund, ...draft, goal: goal === undefined ? fund.goal : goal.trim() ? numberFrom(goal) : null } : fund),
  })),
  startEdit: fund => set({
    draft: { title: fund.title, occasion: fund.occasion, goalType: fund.goalType, goal: fund.goal ? money(fund.goal) : '', story: fund.story, cover: fund.cover, end: fund.end },
    draftStep: 1, storyExample: null, editing: fund.id, hasDraft: true,
  }),
  resetDraft: () => set({ draft: blankDraft(), draftStep: 1, storyExample: null, hasDraft: false, editing: null }),
  submit: () => {
    const state = get()
    const old = state.funds.find(fund => fund.id === state.editing)
    const id = old?.id ?? crypto.randomUUID().slice(0, 8)
    const author = state.profile ?? demoProfile
    const fund: Fund = {
      ...old, ...state.draft, id, author: old?.author ?? (author.first + ' ' + author.last),
      goalType: state.draft.goalType === 'fixed' ? 'fixed' : 'open',
      goal: state.draft.goalType === 'fixed' ? numberFrom(state.draft.goal) : null,
      status: old?.status === 'active' ? 'active' : 'review',
      published: old?.published ?? today(), donations: old?.donations ?? [],
    }
    set({
      funds: old ? state.funds.map(item => item.id === id ? fund : item) : [fund, ...state.funds],
      ownIds: state.ownIds.includes(id) ? state.ownIds : [id, ...state.ownIds],
      draft: blankDraft(), draftStep: 1, storyExample: null, hasDraft: false, editing: null,
    })
    return id
  },
  funds: seed,
  ownIds: [],
  setStatus: (id, status, reason) => set(state => ({
    funds: state.funds.map(fund => fund.id === id ? { ...fund, status, reason, published: status === 'active' && fund.status === 'review' ? today() : fund.published } : fund),
  })),
  finish: (id, thankYou, showResults) => set(state => ({
    funds: state.funds.map(fund => fund.id === id && fund.status === 'active' ? { ...fund, status: 'completed', finished: today(), thankYou, showResults } : fund),
  })),
  addUpdate: (id, update) => set(state => ({
    funds: state.funds.map(fund => fund.id === id ? { ...fund, updates: [update, ...(fund.updates ?? [])] } : fund),
  })),
  payment: null,
  setPayment: payment => set({ payment }),
  receipts: [],
  pay: () => {
    const { payment, funds } = get()
    if (!payment || payment.paid || funds.find(fund => fund.id === payment.fundId)?.status !== 'active') return false
    const donation = { id: crypto.randomUUID(), name: payment.name, note: payment.note, amount: payment.amount, date: today() }
    set(state => ({
      payment: { ...payment, paid: true }, receipts: [{ ...payment, paid: true }, ...state.receipts],
      funds: state.funds.map(fund => fund.id === payment.fundId ? { ...fund, donations: [donation, ...fund.donations] } : fund),
    }))
    return true
  },
}))
