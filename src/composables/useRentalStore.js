import { reactive, computed, watch } from 'vue'
import rentalData from '/public/rental-data.json'

const state = reactive({
  data: rentalData,
  guests: '',   // 目標人數（上限需求）
  hashtag: '',
})

const KEY = 'rental:filters'

// —— 小工具：把 "球員休息、戰術討論" => ["球員休息","戰術討論"]
function splitTags(tagText) {
  return String(tagText || '')
    .split(/[、,，#\s]+/g)     // 支援 、 , ， # 空白
    .map(s => s.trim())
    .filter(Boolean)
}

const filteredList = computed(() => {
  const entries = Object.entries(state.data || {})

  const gRaw = String(state.guests ?? '').trim()
  const g = gRaw === '' ? null : Number(gRaw) // 轉數字
  const q = String(state.hashtag ?? '').trim().toLowerCase()

  return entries.filter(([id, item]) => {
    // 1) 人數：至少可容納 g 人
    const cap = Number(item?.max_capacity ?? 0)
    const okGuests = g === null ? true : (Number.isFinite(cap) && cap >= g)

    // 2) tag：支援 item.tag 是「單字串、多標籤用 、 分隔」
    const tags = splitTags(item?.tag).map(t => t.toLowerCase())
    const okTag = q ? tags.some(t => t.includes(q)) : true

    return okGuests && okTag
  })
})

// 初始化讀取
const saved = localStorage.getItem(KEY)
if (saved) {
  try {
    const obj = JSON.parse(saved)
    state.guests = String(obj?.guests ?? '')
    state.hashtag = String(obj?.hashtag ?? '')
  } catch {}
}

// 監聽寫入
watch(
  () => ({ guests: state.guests, hashtag: state.hashtag }),
  (val) => localStorage.setItem(KEY, JSON.stringify(val)),
  { deep: true }
)

// ✅ 補上你缺的 selectFilters（不然 return 會報錯）
function selectFilters({ guests, hashtag }) {
  state.guests = String(guests ?? '')
  state.hashtag = String(hashtag ?? '')
}

export function useRentalStore() {
  return { state, filteredList, selectFilters }
}
