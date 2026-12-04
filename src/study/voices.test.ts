import { describe, expect, it } from 'vitest'
import { pickVoice, speakable } from './speech.ts'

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
  it('knows the Android voice codes', () => {
    const android = [v('en-us-x-sfg-local', 'en-US'), v('en-us-x-iom-network', 'en-US'), v('en-gb-x-gba-local', 'en-GB'), v('en-gb-x-rjs-network', 'en-GB')]
    expect(pickVoice(android, 'en-US', 'male')?.name).toBe('en-us-x-iom-network')
    expect(pickVoice(android, 'en-US', 'female')?.name).toBe('en-us-x-sfg-local')
    expect(pickVoice(android, 'en-GB', 'male')?.name).toBe('en-gb-x-rjs-network')
    expect(pickVoice(android, 'en-GB', 'female')?.name).toBe('en-gb-x-gba-local')
  })
  it('falls back to any voice of the accent', () => {
    expect(pickVoice([v('Daniel', 'en-GB')], 'en-GB', 'female')?.name).toBe('Daniel')
  })
  it('reads a.m. and p.m. as letters, without the pause of the dots', () => {
    expect(speakable('seven a.m., or seven in the morning')).toBe('seven A M, or seven in the morning')
    expect(speakable("It's 3:00 p.m.")).toBe("It's 3:00 P M")
    expect(speakable('I am happy.')).toBe('I am happy.')
  })
})
