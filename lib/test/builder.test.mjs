import assert from 'node:assert/strict'
import test from 'node:test'
import { Builder } from '../dist/index.mjs'

const mesh = () => ({
    background: '#000000',
    backgroundSize: '200% 200%',
    layers: [
        { from: '#ff0000', to: 'transparent' },
        { from: '#0000ff', to: 'transparent' },
    ],
})

test('mesh size applies to every mesh image before the next gradient', () => {
    const style = new Builder().meshGradient(mesh()).linearGradient({ from: '#000000', to: '#ffffff', backgroundSize: '50% 50%' }).toStyle()

    assert.equal(style.backgroundSize, '200% 200%, 200% 200%, 50% 50%')
})

test('patterns and shadows preserve mesh size alignment', () => {
    const style = new Builder()
        .glow()
        .grid({ backgroundSize: '40px 40px' })
        .meshGradient(mesh())
        .linearGradient({ from: '#000000', to: '#ffffff' })
        .toStyle()

    assert.equal(style.backgroundSize, '40px 40px, 200% 200%, 200% 200%, auto')
})

test('shimmer expands unsized gradients while preserving pattern and mesh sizes', () => {
    const style = new Builder()
        .grid({ backgroundSize: '40px 40px' })
        .meshGradient(mesh())
        .linearGradient({ from: '#000000', to: '#ffffff' })
        .shimmer()
        .toStyle()

    assert.equal(style.backgroundSize, '40px 40px, 200% 200%, 200% 200%, 200% 100%')
})

test('a shadow alone does not add a background size', () => {
    assert.equal(new Builder().glow().toStyle().backgroundSize, undefined)
})

test('lines use the given angle, thickness and spacing', () => {
    const style = new Builder().lines({ color: '#ffffff', angle: '30deg', strokeWidth: '2px', spacing: '1rem', opacity: 0.5 }).toStyle()

    assert.equal(
        style.backgroundImage,
        'repeating-linear-gradient(30deg, transparent 0, rgba(255, 255, 255, 0.5) 0.5px 2px, transparent calc(2px + 0.5px) 1rem)',
    )
    assert.equal(style.backgroundSize, 'auto')
})

test('lines fall back to 45deg and reject invalid lengths', () => {
    const fallback = new Builder().lines().toStyle().backgroundImage

    assert.match(fallback, /^repeating-linear-gradient\(45deg, /)
    assert.equal(new Builder().lines({ angle: 'diagonal' }).toStyle().backgroundImage, fallback)
    assert.throws(() => new Builder().lines({ spacing: 'wide' }), /Invalid CSS length/)
})

test('lines count as one image when sizes are aligned', () => {
    const style = new Builder().lines().linearGradient({ from: '#000000', to: '#ffffff', backgroundSize: '50% 50%' }).toStyle()

    assert.equal(style.backgroundSize, 'auto, 50% 50%')
})

test('lines become a repeating tile only when an animation slides patterns', () => {
    const lines = (options) => new Builder().lines(options).linearGradient({ from: '#000000', to: '#ffffff' })

    assert.equal(lines().drift({ target: 'patterns' }).toStyle().backgroundSize, '16.9706px 16.9706px, auto')
    assert.equal(lines().shimmer({ target: 'all' }).toStyle().backgroundSize, '16.9706px 16.9706px, 200% 100%')
    assert.equal(lines().shimmer().toStyle().backgroundSize, 'auto, 200% 100%')
    assert.equal(lines({ backgroundSize: '50px 50px' }).drift({ target: 'patterns' }).toStyle().backgroundSize, '50px 50px, auto')
    assert.equal(lines({ spacing: '5%' }).drift({ target: 'patterns' }).toStyle().backgroundSize, 'auto, auto')
})

test('the lines tile follows every angle unit', () => {
    const size = (angle) => new Builder().lines({ angle, spacing: '10px' }).drift({ target: 'patterns' }).toStyle().backgroundSize

    assert.equal(size('30deg'), '20px 11.547px')
    assert.equal(size('0deg'), '100% 10px')
    assert.equal(size('0.25turn'), '10px 100%')
    assert.equal(size('100grad'), '10px 100%')
})

test('liquid keeps the lines tile while it moves', () => {
    const style = new Builder().lines().linearGradient({ from: '#000000', to: '#ffffff' }).liquid({ target: 'patterns' }).toStyle()

    assert.equal(style['--xeerpe-liquid-size-from'], '16.9706px 16.9706px, auto')
    assert.equal(style['--xeerpe-liquid-size-to'], '16.9706px 16.9706px, auto')
})

const waveSvg = (options) => decodeURIComponent(new Builder().waves(options).toStyle().backgroundImage)

test('waves draw a tile as wide as the wave and as tall as the spacing', () => {
    const svg = waveSvg({ color: '#ffffff', size: '60px', spacing: '30px', amplitude: '10px', strokeWidth: '3px', opacity: 0.5 })

    assert.match(svg, /width="60px" height="30px" viewBox="0 0 60 30"/)
    assert.match(svg, /stroke="rgba\(255, 255, 255, 0.5\)" stroke-width="3"/)
    assert.match(svg, /M -30 25 C /)
    assert.match(svg, / 0 5 S /)
    assert.match(svg, / 60 5 S /)
})

test('waves turn with the angle and fall back to horizontal', () => {
    assert.match(waveSvg({ angle: '90deg' }), /width="20px" height="40px"[^]*rotate\(90\)/)
    assert.match(waveSvg({ angle: '0.25turn' }), /width="20px" height="40px"[^]*rotate\(90\)/)
    assert.match(waveSvg({ angle: '-30deg' }), /rotate\(-30\)/)
    assert.equal(waveSvg({ angle: 'diagonal' }), waveSvg())
})

test('tilted waves repeat on every edge of the tile', () => {
    const near = (value, step) => Math.abs(value / step - Math.round(value / step)) < 0.002

    for (const degrees of [1, 10, 30, 45, 77, 120, -30, -135]) {
        const svg = waveSvg({ angle: `${degrees}deg` })
        const [width, height] = svg
            .match(/viewBox="0 0 (\S+) (\S+)"/)
            .slice(1)
            .map(Number)
        const rows = [...svg.matchAll(/M (\S+) \S+ C \S+ \S+ \S+ \S+ (\S+) /g)].map(([, x, next]) => [Number(x), Number(next)])
        const wave = (rows[0][1] - rows[0][0]) * 2
        const peaks = [...svg.matchAll(/M (\S+) (\S+) C \S+ (\S+) \S+ (\S+) (\S+) /g)].map(([, x, y, , nextY, next]) =>
            Number(y) < Number(nextY) ? Number(x) : Number(next),
        )
        const shift = peaks[1] - peaks[0]
        const sin = Math.sin((degrees * Math.PI) / 180)
        const cos = Math.cos((degrees * Math.PI) / 180)

        assert.ok(Math.abs(wave / 40 - 1) <= 0.031, `${degrees}deg length ${wave}`)
        for (const [along, across] of [
            [width * cos, -width * sin],
            [height * sin, height * cos],
        ]) {
            assert.ok(near(across, 20), `${degrees}deg rows`)
            assert.ok(near(along - (across / 20) * shift, wave), `${degrees}deg phase`)
        }
    }
})

test('tall waves are drawn again where they overflow the tile', () => {
    const count = (options) => waveSvg(options).match(/M /g).length

    assert.equal(count(), 1)
    assert.equal(count({ amplitude: '12px', spacing: '20px' }), 3)
    assert.equal(count({ amplitude: '40px', spacing: '20px' }), 5)
})

test('waves reject invalid lengths', () => {
    assert.throws(() => new Builder().waves({ amplitude: 'tall' }), /Invalid CSS length/)
})
