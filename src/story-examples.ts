const examples = [
  'Мне хочется превратить важный для меня день в возможность помочь другим.',
  'Я решила создать этот сбор, потому что верю в силу совместных действий.',
  'Для меня важно, чтобы больше женщин могли получить необходимую поддержку.',
  'Мне хочется объединить близких вокруг действительно важного дела.',
  'Этот сбор — мой способ поддержать тех, кому сейчас особенно нужна помощь.',
  'Я верю, что даже небольшой вклад может стать частью больших перемен.',
  'Сегодня мне хочется поделиться с вами тем, что для меня действительно важно.',
  'Я хочу использовать этот повод, чтобы вместе сделать что-то хорошее.',
  'Поддержка других — одна из ценностей, которыми мне хочется делиться.',
  'Мне хочется, чтобы эта инициатива стала нашим общим добрым делом.',
]

export const storyLimit = 2000

export type StoryExample = { text: string; start: number | null }

export function trackStoryExample(before: string, after: string, example: StoryExample): StoryExample {
  const { start, text } = example
  if (start === null || before === after) return example

  const end = start + text.length
  if (before.slice(0, end) === after.slice(0, end)) return example

  const suffix = before.slice(start)
  if (after.endsWith(suffix)) return { text, start: after.length - suffix.length }

  return { text, start: null }
}

export function insertStoryExample(story: string, previous: StoryExample | null) {
  const replaceAt = previous?.start ?? null
  const canReplace = previous && replaceAt !== null
    && story.slice(replaceAt, replaceAt + previous.text.length) === previous.text

  const separator = !story || story.endsWith('\n\n') ? '' : story.endsWith('\n') ? '\n' : '\n\n'
  const start = canReplace ? replaceAt : story.length + separator.length
  const before = canReplace ? story.slice(0, replaceAt) : story + separator
  const after = canReplace ? story.slice(replaceAt + previous.text.length) : ''
  const choices = examples.filter(text => text !== previous?.text && before.length + text.length + after.length <= storyLimit)
  if (!choices.length) return null

  const text = choices[Math.floor(Math.random() * choices.length)]
  return { story: before + text + after, example: { text, start } }
}
