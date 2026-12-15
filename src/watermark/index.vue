<script lang="ts" setup>
import '../common/style.scss'
import type { CSSProperties } from 'vue'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

defineOptions({
  name: 'RWatermark',
})

const {
  content = '',
  font,
  gap = 100,
  height = 0,
  image,
  imageHeight,
  imageWidth,
  opacity = 0.2,
  rotate = -22,
  width = 0,
  zIndex = 9,
} = defineProps<{
  /** Watermark text content. Can be a single string or multiple lines. */
  content?: string | string[],
  /** Font style of the watermark text. */
  font?: {
    color?: string,
    fontSize?: number | string,
    fontWeight?: string | number,
    fontFamily?: string,
    fontStyle?: string,
  },
  /**
   * Gap between watermarks in pixels.
   * @default 100
   */
  gap?: number | [number, number],
  /** Height of the watermark area in pixels. */
  height?: number,
  /** Background image URL of the watermark. */
  image?: string,
  /** Height of the watermark image in pixels. */
  imageHeight?: number,
  /** Width of the watermark image in pixels. */
  imageWidth?: number,
  /**
   * Opacity of the watermark.
   * @default 0.2
   */
  opacity?: number,
  /**
   * Rotation angle of the watermark in degrees.
   * @default -22
   */
  rotate?: number,
  /** Width of the watermark area in pixels. */
  width?: number,
  /**
   * z-index of the watermark layer.
   * @default 9
   */
  zIndex?: number,
}>()

defineSlots<{
  /** Content covered by the watermark. */
  default?: (props: {}) => any,
}>()

const dataUrl = ref('')

function draw() {
  if (typeof document === 'undefined') return
  if (!image && !content) {
    dataUrl.value = ''
    return
  }
  const lines = Array.isArray(content) ? content : (content ? [content] : [])
  const fontSize = typeof font?.fontSize === 'number' ? `${font.fontSize}px` : (font?.fontSize ?? '14px')
  const numericFontSize = Number.parseFloat(fontSize) || 14
  const fontFamily = font?.fontFamily ?? 'sans-serif'
  const fontWeight = font?.fontWeight ?? 'normal'
  const fontStyle = font?.fontStyle ?? 'normal'
  const color = font?.color ?? 'rgba(0, 0, 0, 0.15)'
  const gapX = Array.isArray(gap) ? gap[0] : gap
  const gapY = Array.isArray(gap) ? gap[1] : gap
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const contentWidth = lines.reduce((max, line) => Math.max(max, line.length * numericFontSize), 0) || 1
  const contentHeight = Math.max(lines.length * numericFontSize * 1.2, numericFontSize)
  const canvasWidth = image ? (imageWidth ?? 100) + gapX * 2 : contentWidth + gapX * 2
  const canvasHeight = image ? (imageHeight ?? 100) + gapY * 2 : contentHeight + gapY * 2
  canvas.width = Math.max(1, Math.round(canvasWidth))
  canvas.height = Math.max(1, Math.round(canvasHeight))
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.translate(canvas.width / 2, canvas.height / 2)
  ctx.rotate((rotate * Math.PI) / 180)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  if (image) {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      ctx.drawImage(img, -(imageWidth ?? 100) / 2, -(imageHeight ?? 100) / 2, imageWidth ?? 100, imageHeight ?? 100)
      dataUrl.value = canvas.toDataURL('image/png')
    }
    img.src = image
    return
  }
  ctx.font = `${fontStyle} ${fontWeight} ${fontSize} ${fontFamily}`
  ctx.fillStyle = color
  lines.forEach((line, index) => {
    const offsetY = (index - (lines.length - 1) / 2) * numericFontSize * 1.2
    ctx.fillText(line, 0, offsetY)
  })
  dataUrl.value = canvas.toDataURL('image/png')
}

onMounted(draw)
watch(() => [content, font, gap, image, imageHeight, imageWidth, rotate], draw, { deep: true })

const backgroundImage = computed(() => (dataUrl.value ? `url(${dataUrl.value})` : undefined))

const layerStyle = computed<CSSProperties>(() => ({
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  backgroundImage: backgroundImage.value,
  backgroundRepeat: 'repeat',
  opacity,
  zIndex,
}))

const containerStyle = computed<CSSProperties>(() => ({
  position: 'relative',
  width: width ? `${width}px` : undefined,
  height: height ? `${height}px` : undefined,
}))

onBeforeUnmount(() => {
  dataUrl.value = ''
})
</script>

<template>
  <div class="r-watermark" :style="containerStyle">
    <div class="r-watermark__layer" :style="layerStyle"></div>
    <slot></slot>
  </div>
</template>

<style lang="scss">
.r-watermark {
  overflow: hidden;
  &__layer {
    background-size: auto;
  }
}
</style>
