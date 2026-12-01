import type { Character, CharactersResponse } from '../types'

const BASE_URL = 'https://thesimpsonsapi.com/api'
const CDN_URL = 'https://cdn.thesimpsonsapi.com/500'

export async function getCharacters(page = 1): Promise<CharactersResponse> {
  const res = await fetch(`${BASE_URL}/characters?page=${page}`)
  if (!res.ok) throw new Error('No se pudieron cargar los personajes')
  return res.json()
}

export function getImageUrl(path: string): string {
  return `${CDN_URL}${path}`
}

export async function getAllCharacters(): Promise<Character[]> {
  const first = await getCharacters(1)
  const rest = await Promise.all(
    Array.from({ length: first.pages - 1 }, (_, i) => getCharacters(i + 2))
  )
  return [...first.results, ...rest.flatMap((r) => r.results)]
}
