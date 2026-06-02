import { mkdir, readFile, writeFile } from 'fs/promises'
import { tmpdir } from 'os'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const MAX_MEMORY_ITEMS = 8
const __dirname = dirname(fileURLToPath(import.meta.url))

function resolveStorePath() {
  const customPath = String(process.env.STORY_MEMORY_STORE_PATH || '').trim()
  if (customPath) return customPath
  if (process.env.NODE_ENV === 'production' || process.env.RAILWAY_ENVIRONMENT) {
    return join(tmpdir(), 'storypal-memory-store.json')
  }
  return join(__dirname, '../data/storypal-memory-store.json')
}

const STORE_PATH = resolveStorePath()

const DEFAULT_MEMORY = {
  interactionCount: 0,
  lastMood: '温暖',
  recentMessages: [],
}

let storyMemory = { ...DEFAULT_MEMORY }
let isLoaded = false
let persistenceAvailable = true

async function safePersistMemory() {
  if (!persistenceAvailable) return false
  try {
    await mkdir(dirname(STORE_PATH), { recursive: true })
    await writeFile(STORE_PATH, JSON.stringify(storyMemory, null, 2), 'utf8')
    return true
  } catch (error) {
    persistenceAvailable = false
    console.warn('⚠️ [StoryMemory] 持久化不可用，已退回进程内存模式:', error.message)
    return false
  }
}

async function ensureMemoryLoaded() {
  if (isLoaded) return
  try {
    const raw = await readFile(STORE_PATH, 'utf8')
    const parsed = JSON.parse(raw)
    storyMemory = {
      interactionCount: typeof parsed.interactionCount === 'number' ? parsed.interactionCount : 0,
      lastMood: typeof parsed.lastMood === 'string' ? parsed.lastMood : '温暖',
      recentMessages: Array.isArray(parsed.recentMessages) ? parsed.recentMessages : [],
    }
  } catch {
    await safePersistMemory()
  }
  isLoaded = true
}

export async function getStoryMemoryContext() {
  await ensureMemoryLoaded()
  return {
    interactionCount: storyMemory.interactionCount,
    lastMood: storyMemory.lastMood,
    recentMessages: [...storyMemory.recentMessages],
  }
}

export async function rememberStoryMessage(message) {
  await ensureMemoryLoaded()
  if (!message?.text) return

  const lastMessage = storyMemory.recentMessages[storyMemory.recentMessages.length - 1]
  if (lastMessage?.text === message.text) return

  storyMemory.interactionCount += 1
  storyMemory.lastMood = message.mood || storyMemory.lastMood
  storyMemory.recentMessages.push({
    title: message.title || '',
    text: message.text,
    mood: message.mood || '温暖',
    ageRange: message.ageRange || '7-12',
    lesson: message.lesson || '',
    at: Date.now(),
  })

  if (storyMemory.recentMessages.length > MAX_MEMORY_ITEMS) {
    storyMemory.recentMessages = storyMemory.recentMessages.slice(-MAX_MEMORY_ITEMS)
  }

  await safePersistMemory()
}

export async function clearStoryMemory() {
  await ensureMemoryLoaded()
  storyMemory = { ...DEFAULT_MEMORY }
  await safePersistMemory()
}
