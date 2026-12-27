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
