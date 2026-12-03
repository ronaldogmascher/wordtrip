import { describe, expect, it } from 'vitest'
import { pickVoice } from './speech.ts'

const v = (name: string, lang: string) => ({ name, lang }) as SpeechSynthesisVoice

describe('voice gender', () => {
  const voices = [v('Google US English', 'en-US'), v('Microsoft David - English (United States)', 'en-US'), v('Microsoft Zira - English (United States)', 'en-US'),
    v('Google UK English Female', 'en-GB'), v('Google UK English Male', 'en-GB')]
  it('picks a voice of the chosen gender for the accent', () => {
    expect(pickVoice(voices, 'en-US', 'female')?.name).toContain('Zira')
    expect(pickVoice(voices, 'en-US', 'male')?.name).toContain('David')
    expect(pickVoice(voices, 'en-GB', 'female')?.name).toBe('Google UK English Female')
    expect(pickVoice(voices, 'en-GB', 'male')?.name).toBe('Google UK English Male')
  })
  it('falls back to any voice of the accent', () => {
    expect(pickVoice([v('Daniel', 'en-GB')], 'en-GB', 'female')?.name).toBe('Daniel')
  })
})
