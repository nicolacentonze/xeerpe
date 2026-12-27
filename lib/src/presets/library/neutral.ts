import { PresetConfig } from '../../models/index.ts'

export const neutralPresets: Record<string, PresetConfig> = {
    paper: (builder) => {
        builder
            .meshGradient({
                background: '#f8f3e9',
                layers: [
                    { position: '35% 30%', from: '#fffdf8ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '35% 30%', from: '#fffdf8cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.1, scale: 0.75 })
            .vignette({ color: '#7a6040', intensity: 0.12, spread: 0.4 })
    },
    linen: (builder) => {
        builder
            .meshGradient({
                background: '#efe7d7',
                layers: [
                    { position: '30% 25%', from: '#faf6eeec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 25%', from: '#faf6eecb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '95% 95%', from: '#dacfbaec', to: 'transparent', colorToPosition: '36%' },
                    { position: '95% 95%', from: '#dacfbacb', to: 'transparent', colorToPosition: '62%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.12, scale: 0.9 })
    },
    ivory: (builder) => {
        builder
            .meshGradient({
                background: '#fcf7ea',
                layers: [
                    { position: '30% 25%', from: '#ffffffec', to: 'transparent', colorToPosition: '36%' },
                    { position: '30% 25%', from: '#ffffffcb', to: 'transparent', colorToPosition: '62%' },
                    { position: '90% 90%', from: '#f0e6cca1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 90%', from: '#f0e6cc75', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.5 })
    },
    porcelain: (builder) => {
        builder
            .linearGradient({
                angle: '120deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '20%' },
                    { color: '#ffffff99', position: '45%' },
                    { color: '#ffffff00', position: '75%' },
                ],
            })
            .meshGradient({
                background: '#f2f4f5',
                layers: [
                    { position: '30% 25%', from: '#ffffffec', to: 'transparent', colorToPosition: '36%' },
                    { position: '30% 25%', from: '#ffffffcb', to: 'transparent', colorToPosition: '62%' },
                    { position: '90% 90%', from: '#dde3e8a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 90%', from: '#dde3e875', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
    },
    sand: (builder) => {
        builder
            .meshGradient({
                background: '#e5d3b3',
                layers: [
                    { position: '25% 20%', from: '#f5ead8ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '25% 20%', from: '#f5ead8cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '95% 95%', from: '#ccb188ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '95% 95%', from: '#ccb188cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.14, scale: 0.85 })
    },
    stone: (builder) => {
        builder
            .meshGradient({
                background: '#a9a49b',
                layers: [
                    { position: '25% 25%', from: '#c9c5bdec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '25% 25%', from: '#c9c5bdcb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 90%', from: '#85817aec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 90%', from: '#85817acb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.18, scale: 0.7 })
    },
    concrete: (builder) => {
        builder
            .meshGradient({
                background: '#9a9a96',
                layers: [
                    { position: '30% 25%', from: '#b8b8b3ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 25%', from: '#b8b8b3cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 90%', from: '#7d7d79ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 90%', from: '#7d7d79cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.25, scale: 0.9 })
    },
    marble: (builder) => {
        builder
            .linearGradient({
                angle: '125deg',
                colors: [
                    { color: '#00000000', position: '0%' },
                    { color: '#00000000', position: '22%' },
                    { color: '#9a948c22', position: '27%' },
                    { color: '#00000000', position: '33%' },
                    { color: '#00000000', position: '58%' },
                    { color: '#9a948c1a', position: '62%' },
                    { color: '#00000000', position: '67%' },
                ],
            })
            .meshGradient({
                background: '#f4f2ef',
                layers: [
                    { position: '30% 30%', from: '#ffffffec', to: 'transparent', colorToPosition: '36%' },
                    { position: '30% 30%', from: '#ffffffcb', to: 'transparent', colorToPosition: '62%' },
                    { position: '85% 85%', from: '#d9d4ce6f', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 85%', from: '#d9d4ce4b', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.06, scale: 0.4 })
    },
    'black-marble': (builder) => {
        builder
            .linearGradient({
                angle: '125deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '24%' },
                    { color: '#ffffff1a', position: '28%' },
                    { color: '#ffffff00', position: '33%' },
                    { color: '#ffffff00', position: '56%' },
                    { color: '#c9a22733', position: '60%' },
                    { color: '#ffffff00', position: '65%' },
                ],
            })
            .meshGradient({
                background: '#0e0e10',
                layers: [
                    { position: '30% 25%', from: '#2a2a2eec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 25%', from: '#2a2a2ecb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.08, scale: 0.4 })
    },
    slate: (builder) => {
        builder
            .meshGradient({
                background: '#3a4552',
                layers: [
                    { position: '25% 20%', from: '#586674ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '25% 20%', from: '#586674cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 95%', from: '#242c35ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#242c35cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.12, scale: 0.6 })
    },
    smoke: (builder) => {
        builder
            .meshGradient({
                background: '#6e7277',
                layers: [
                    { position: '20% 30%', from: '#a3a7abec', to: 'transparent', colorToPosition: '36%' },
                    { position: '20% 30%', from: '#a3a7abcb', to: 'transparent', colorToPosition: '62%' },
                    { position: '75% 60%', from: '#8a8e93a1', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '75% 60%', from: '#8a8e9375', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '95% 100%', from: '#4a4d51ec', to: 'transparent', colorToPosition: '36%' },
                    { position: '95% 100%', from: '#4a4d51cb', to: 'transparent', colorToPosition: '62%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    ash: (builder) => {
        builder
            .meshGradient({
                background: '#c9c8c4',
                layers: [
                    { position: '30% 25%', from: '#e6e5e1ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 25%', from: '#e6e5e1cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '95% 95%', from: '#a6a5a1ec', to: 'transparent', colorToPosition: '36%' },
                    { position: '95% 95%', from: '#a6a5a1cb', to: 'transparent', colorToPosition: '62%' },
                ],
            })
            .grain({ intensity: 0.9 })
    },
    graphite: (builder) => {
        builder
            .linearGradient({
                angle: '120deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '25%' },
                    { color: '#ffffff0d', position: '45%' },
                    { color: '#ffffff00', position: '70%' },
                ],
            })
            .meshGradient({
                background: '#2a2c2f',
                layers: [
                    { position: '25% 20%', from: '#45484cec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '25% 20%', from: '#45484ccb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 95%', from: '#17181aec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#17181acb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    charcoal: (builder) => {
        builder
            .meshGradient({
                background: '#1c1d1f',
                layers: [
                    { position: '30% 25%', from: '#333538ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 25%', from: '#333538cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.1, scale: 0.7 })
            .vignette({ intensity: 0.4, spread: 0.4 })
    },
    ink: (builder) => {
        builder
            .meshGradient({
                background: '#0b0d15',
                layers: [
                    { position: '30% 25%', from: '#1b2236ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 25%', from: '#1b2236cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 95%', from: '#05060aec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#05060acb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1.2 })
    },
    mono: (builder) => {
        builder
            .linearGradient({
                angle: '135deg',
                colors: [
                    { color: '#f5f5f5', position: '0%' },
                    { color: '#bdbdbd', position: '50%' },
                    { color: '#1f1f1f', position: '100%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    'zen-rake': (builder) => {
        builder
            .meshGradient({
                background: '#ece2d2',
                layers: [
                    { position: '20% 0%', size: '80% 95%', from: '#fffaf0', to: 'transparent' },
                    { position: '95% 100%', size: '75% 90%', from: '#cdb898', to: 'transparent' },
                ],
            })
            .waves({
                color: '#ffffff',
                angle: '12deg',
                size: '480px',
                amplitude: '42px',
                spacing: '12px',
                strokeWidth: '4px',
                opacity: 0.5,
            })
            .waves({
                color: '#7a6040',
                angle: '12deg',
                size: '480px',
                amplitude: '42px',
                spacing: '12px',
                strokeWidth: '6px',
                opacity: 0.14,
            })
            .grain({ intensity: 1.2 })
    },
    'soft-waves': (builder) => {
        builder
            .linearGradient({ direction: 'to bottom', from: '#fbf9f5', to: '#f0ebe2' })
            .waves({ color: '#a08c6c', size: '360px', amplitude: '18px', spacing: '48px', strokeWidth: '1.5px', opacity: 0.22 })
    },
    'snow-drift': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#ffffff', position: '0%' },
                    { color: '#ffffff', position: '60%' },
                    { color: '#dbe6ef', position: '60%' },
                    { color: '#b9cbd9', position: '100%' },
                ],
            })
            .waves({
                color: '#ffffff',
                size: '900px',
                amplitude: '30px',
                spacing: '400px',
                strokeWidth: '140px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#ffffff',
                size: '660px',
                amplitude: '28px',
                spacing: '400px',
                strokeWidth: '216px',
                opacity: 0.5,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#ffffff',
                size: '1100px',
                amplitude: '34px',
                spacing: '400px',
                strokeWidth: '290px',
                opacity: 0.4,
                backgroundSize: 'auto 100%',
            })
    },
    pinstripe: (builder) => {
        builder
            .linearGradient({ direction: 'to bottom', from: '#fcfaf6', to: '#f4f0e8' })
            .lines({ color: '#7d7462', angle: '90deg', spacing: '16px', strokeWidth: '1px', opacity: 0.2 })
    },
    'window-light': (builder) => {
        builder
            .linearGradient({
                angle: '115deg',
                colors: [
                    { color: '#f3e9da', position: '0%' },
                    { color: '#fff9ee', position: '50%' },
                    { color: '#efe2cf', position: '100%' },
                ],
            })
            .lines({ color: '#b08f63', angle: '112deg', spacing: '96px', strokeWidth: '34px', opacity: 0.12 })
            .lines({ color: '#b08f63', angle: '112deg', spacing: '96px', strokeWidth: '42px', opacity: 0.08 })
    },
}
