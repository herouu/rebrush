import { useData } from 'vitepress'
import { computed } from 'vue'

export function useDocsI18n() {
  const { lang } = useData()
  const isZh = computed(() => lang.value.toLowerCase().startsWith('zh'))
  function t(zh: string, en: string) {
    return isZh.value ? zh : en
  }
  return { isZh, t }
}
