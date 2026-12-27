import {
    BuilderLayer,
    CSSProperties,
    DotsOptions,
    GridOptions,
    LinesOptions,
    PatternOptions,
    PatternType,
    RaysOptions,
    StarsOptions,
    WavesOptions,
} from '../models/index.ts'
import { angleToRadians, parseLength, withAlpha } from '../utils/index.ts'
import { isValidAngle, isValidCSSPosition } from '../validations/index.ts'

const toDataUrl = (svg: string): string => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`

export const dotsBuilder = (options: DotsOptions): string => {
    const { color = '#000000', background = 'transparent', size = '20px', spacing, opacity, strokeWidth } = options

    const gap = parseLength(spacing ?? size)
    const r = strokeWidth ? parseLength(strokeWidth).value : parseLength(size).value * 0.15
    const c = withAlpha(color, opacity, 0.2)

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${gap.value}${gap.unit}" height="${gap.value}${gap.unit}" viewBox="0 0 ${gap.value} ${gap.value}">
                    <rect width="${gap.value}" height="${gap.value}" fill="${background}"/>
                    <circle cx="${gap.value / 2}" cy="${gap.value / 2}" r="${r}" fill="${c}"/>
                </svg>`

    return toDataUrl(svg)
}

export const gridBuilder = (options: GridOptions): string => {
    const { color = '#000000', background = 'transparent', size = '40px', opacity, strokeWidth = '1px' } = options

    const s = parseLength(size)
    const sw = parseLength(strokeWidth).value
    const c = withAlpha(color, opacity, 0.1)

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${s.value}${s.unit}" height="${s.value}${s.unit}" viewBox="0 0 ${s.value} ${s.value}">
                    <rect width="${s.value}" height="${s.value}" fill="${background}"/>
                    <path d="M ${s.value} 0 L 0 0 0 ${s.value}" fill="none" stroke="${c}" stroke-width="${sw}"/>
                </svg>`

    return toDataUrl(svg)
}

export const starsBuilder = (options: StarsOptions): string => {
    const { color = '#ffffff', background = 'transparent', size = '200px', count = 24, seed = 1, opacity, strokeWidth = '1.4px' } = options

    const s = parseLength(size)
    const maxRadius = parseLength(strokeWidth).value
    const c = withAlpha(color, opacity, 0.9)

    let state = Math.max(1, Math.round(seed)) % 2147483647
    const random = () => (state = (state * 16807) % 2147483647) / 2147483647

    const stars = Array.from({ length: Math.max(0, Math.round(count)) }, () => {
        const cx = (random() * s.value).toFixed(1)
        const cy = (random() * s.value).toFixed(1)
        const r = (0.4 + random() * Math.max(0, maxRadius - 0.4)).toFixed(2)
        const o = (0.35 + random() * 0.65).toFixed(2)
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" opacity="${o}"/>`
    }).join('')

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${s.value}${s.unit}" height="${s.value}${s.unit}" viewBox="0 0 ${s.value} ${s.value}">
                    <rect width="${s.value}" height="${s.value}" fill="${background}"/>
                    ${stars}
                </svg>`

    return toDataUrl(svg)
}

export const raysBuilder = (options: RaysOptions): string => {
    const { color = '#000000', background = 'transparent', count = 12, position = 'center', angle = '0deg', opacity } = options

    const c = withAlpha(color, opacity, 0.15)
    const step = 360 / Math.max(1, Math.round(count))
    const half = +(step / 2).toFixed(4)
    const at = isValidCSSPosition(position) ? position : 'center'
    const from = isValidAngle(angle) ? angle : '0deg'

    return `repeating-conic-gradient(from ${from} at ${at}, ${c} 0deg ${half}deg, ${background} ${half}deg ${+step.toFixed(4)}deg)`
}

export const linesBuilder = (options: LinesOptions): string => {
    const { color = '#000000', background = 'transparent', angle = '45deg', spacing = '12px', opacity, strokeWidth = '1px' } = options

    const c = withAlpha(color, opacity, 0.15)
    const gap = parseLength(spacing)
    const line = parseLength(strokeWidth)
    const direction = isValidAngle(angle) ? angle : '45deg'
    const end = `${line.value}${line.unit}`

    return `repeating-linear-gradient(${direction}, ${background} 0, ${c} 0.5px ${end}, ${background} calc(${end} + 0.5px) ${gap.value}${gap.unit})`
}

export const linesTileSize = ({ angle = '45deg', spacing = '12px', strokeWidth = '1px' }: LinesOptions): string | undefined => {
    const gap = parseLength(spacing)
    if (gap.unit === '%' || parseLength(strokeWidth).unit === '%') return undefined

    const radians = angleToRadians(isValidAngle(angle) ? angle : '45deg')
    const side = (projection: number) =>
        Math.abs(projection) < 1e-6 ? '100%' : `${+(gap.value / Math.abs(projection)).toFixed(4)}${gap.unit}`

    return `${side(Math.sin(radians))} ${side(Math.cos(radians))}`
}

const wavesTile = (radians: number, length: number, gap: number) => {
    const sin = Math.sin(radians)
    const cos = Math.cos(radians)

    if (Math.abs(sin) < 0.01) return { width: length, height: gap, rotation: 0, length, shift: 0 }
    if (Math.abs(cos) < 0.01) return { width: gap, height: length, rotation: Math.PI / 2, length, shift: 0 }

    const down = (gap * sin) / cos
    const across = (gap * cos) / sin
    const limit = Math.min(64, Math.max(24, Math.ceil(length / gap) + 1))
    let best = { rows: 1, columns: 1, length, shift: 0, error: Infinity }

    for (let rows = 1; rows <= limit; rows++) {
        for (let columns = 1; columns <= limit; columns++) {
            const downWaves = Math.round((rows * down) / length) / rows
            const acrossWaves = Math.round((columns * across) / length) / columns
            if (downWaves + acrossWaves === 0) continue

            const fitted = (down + across) / (downWaves + acrossWaves)
            const shift = down - downWaves * fitted
            const error = Math.max(1, Math.abs(fitted / length - 1) / 0.03, Math.abs(shift / fitted) / 0.05)
            const smaller = rows * columns < best.rows * best.columns

            if (error < best.error || (error === best.error && smaller)) best = { rows, columns, length: fitted, shift, error }
        }
    }

    return {
        width: (best.columns * gap) / Math.abs(sin),
        height: (best.rows * gap) / Math.abs(cos),
        rotation: radians,
        length: best.length,
        shift: best.shift,
    }
}

export const wavesBuilder = (options: WavesOptions): string => {
    const {
        color = '#000000',
        background = 'transparent',
        angle = '0deg',
        size = '40px',
        spacing = '20px',
        amplitude = '5px',
        opacity,
        strokeWidth = '2px',
    } = options

    const { value: requestedLength, unit } = parseLength(size)
    const gap = parseLength(spacing)
    const height = Math.abs(parseLength(amplitude).value)
    const sw = parseLength(strokeWidth).value
    const c = withAlpha(color, opacity, 0.15)

    const tile = wavesTile(angleToRadians(isValidAngle(angle) ? angle : '0deg'), requestedLength, gap.value)
    const sin = Math.sin(tile.rotation)
    const cos = Math.cos(tile.rotation)
    const alongCorners = [0, tile.width * cos, tile.height * sin, tile.width * cos + tile.height * sin]
    const acrossCorners = [0, -tile.width * sin, tile.height * cos, tile.height * cos - tile.width * sin]

    const round = (value: number) => +value.toFixed(3)
    const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, index) => from + index)
    const half = tile.length / 2
    const reach = Math.min(height + sw / 2, gap.value * 20)
    const firstRow = Math.floor(round((Math.min(...acrossCorners) - reach) / gap.value - 0.5)) + 1
    const lastRow = Math.ceil(round((Math.max(...acrossCorners) + reach) / gap.value - 0.5)) - 1

    const waves = range(firstRow, lastRow)
        .map((row) => {
            const middle = gap.value * (row + 0.5)
            const offset = tile.shift * row
            const firstStep = Math.floor(round((Math.min(...alongCorners) - offset) / half)) - 1
            const lastStep = Math.ceil(round((Math.max(...alongCorners) - offset) / half)) + 1
            const x = (step: number) => offset + step * half
            const y = (step: number) => round(middle + (step % 2 === 0 ? -height : height))
            const start = `M ${round(x(firstStep))} ${y(firstStep)} C ${round(x(firstStep) + half * 0.3642)} ${y(firstStep)}`
            const curves = range(firstStep + 1, lastStep).map(
                (step) => `${round(x(step) - half * 0.3642)} ${y(step)} ${round(x(step))} ${y(step)}`,
            )
            return `${start} ${curves.join(' S ')}`
        })
        .join(' ')

    const width = +tile.width.toFixed(4)
    const tall = +tile.height.toFixed(4)
    const degrees = round((tile.rotation * 180) / Math.PI)

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}${unit}" height="${tall}${gap.unit}" viewBox="0 0 ${width} ${tall}">
                    <rect width="${width}" height="${tall}" fill="${background}"/>
                    <path d="${waves}" transform="rotate(${degrees})" fill="none" stroke="${c}" stroke-width="${sw}"/>
                </svg>`

    return toDataUrl(svg)
}

export const buildPatternByType = (type: PatternType, options: PatternOptions): string => {
    switch (type) {
        case 'dots':
            return dotsBuilder(options as DotsOptions)
        case 'grid':
            return gridBuilder(options as GridOptions)
        case 'stars':
            return starsBuilder(options as StarsOptions)
        case 'rays':
            return raysBuilder(options as RaysOptions)
        case 'lines':
            return linesBuilder(options as LinesOptions)
        case 'waves':
            return wavesBuilder(options as WavesOptions)
        default:
            throw new Error(`Unknown pattern type: ${type}`)
    }
}

export const buildPatternLayer = (type: PatternType, options: PatternOptions): BuilderLayer => {
    const properties: CSSProperties = {
        backgroundImage: buildPatternByType(type, options),
        backgroundSize: options.backgroundSize ?? 'auto',
    }

    const slidingSize = type === 'lines' && properties.backgroundSize === 'auto' ? linesTileSize(options as LinesOptions) : undefined

    return { type: 'pattern', properties, slidingSize }
}
