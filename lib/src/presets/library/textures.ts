import { PresetConfig } from '../../models/index.ts'

export const texturePresets: Record<string, PresetConfig> = {
    blueprint: (builder) => {
        builder
            .meshGradient({
                background: '#00399d',
                layers: [
                    { position: '30% 25%', from: '#1667e6a1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '30% 25%', from: '#1667e675', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '90% 95%', from: '#00276fec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#00276fcb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grid({ color: '#ffffff', size: '24px', opacity: 0.16 })
    },
    'graph-paper': (builder) => {
        builder
            .meshGradient({
                background: '#fbfaf5',
                layers: [
                    { position: '30% 30%', from: '#ffffffec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 30%', from: '#ffffffcb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grid({ color: '#5b8def', size: '20px', opacity: 0.16 })
    },
    chalkboard: (builder) => {
        builder
            .meshGradient({
                background: '#1d2c23',
                layers: [
                    { position: '30% 30%', from: '#32473a7e', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 30%', from: '#32473a57', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 95%', from: '#111a15ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#111a15cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.16, scale: 0.6 })
            .vignette({ intensity: 0.4, spread: 0.45 })
    },
    polka: (builder) => {
        builder
            .meshGradient({
                background: '#ff5c87',
                layers: [
                    { position: '25% 25%', from: '#ff98b1a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '25% 25%', from: '#ff98b175', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 90%', from: '#f42865a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 90%', from: '#f4286575', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .dots({ color: '#ffffff', size: '28px', strokeWidth: '4', opacity: 0.35 })
    },
    halftone: (builder) => {
        builder
            .meshGradient({
                background: '#ffcd00',
                layers: [
                    { position: '25% 25%', from: '#fff095a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '25% 25%', from: '#fff09575', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 90%', from: '#ff9900a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 90%', from: '#ff990075', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .dots({ color: '#1a1a1a', size: '12px', strokeWidth: '2', opacity: 0.16 })
    },
    terminal: (builder) => {
        builder
            .meshGradient({
                background: '#010a05',
                layers: [
                    { position: '50% 40%', from: '#005c236f', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '50% 40%', from: '#005c234b', to: 'transparent', colorToPosition: '74.4%' },
                ],
            })
            .grid({ color: '#39ff88', size: '4px', opacity: 0.05 })
            .grain({ intensity: 1.2 })
            .vignette({ intensity: 0.7, spread: 0.5 })
    },
    carbon: (builder) => {
        builder
            .linearGradient({
                angle: '120deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '25%' },
                    { color: '#ffffff12', position: '45%' },
                    { color: '#ffffff00', position: '70%' },
                ],
            })
            .meshGradient({
                background: '#1a1a1a',
                layers: [
                    { position: '30% 25%', from: '#2e2e2eec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 25%', from: '#2e2e2ecb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grid({ color: '#000000', size: '6px', strokeWidth: '2', opacity: 0.5 })
    },
    'film-noir': (builder) => {
        builder
            .meshGradient({
                background: '#101010',
                layers: [
                    { position: '35% 30%', from: '#6e6e6e6f', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '35% 30%', from: '#6e6e6e4b', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '40% 35%', from: '#2a2a2aec', to: 'transparent', colorToPosition: '50.4%' },
                    { position: '40% 35%', from: '#2a2a2acb', to: 'transparent', colorToPosition: '86.8%' },
                ],
            })
            .grain({ intensity: 1.5 })
            .vignette({ intensity: 0.8, spread: 0.55 })
    },
    vintage: (builder) => {
        builder
            .meshGradient({
                background: '#dcc399',
                layers: [
                    { position: '35% 30%', from: '#f4e3c1a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '35% 30%', from: '#f4e3c175', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 95%', from: '#ac8950a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#ac895075', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.14, scale: 0.75 })
            .vignette({ color: '#4a3418', intensity: 0.4, spread: 0.5 })
    },
    sepia: (builder) => {
        builder
            .meshGradient({
                background: '#ab7953',
                layers: [
                    { position: '35% 30%', from: '#e0b78ca1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '35% 30%', from: '#e0b78c75', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 95%', from: '#613d24ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#613d24cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1.3 })
            .vignette({ color: '#2a1a0f', intensity: 0.45, spread: 0.5 })
    },
    kraft: (builder) => {
        builder
            .meshGradient({
                background: '#c69861',
                layers: [
                    { position: '30% 25%', from: '#dcb783ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 25%', from: '#dcb783cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 95%', from: '#a07541ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#a07541cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.2, scale: 0.8 })
    },
    canvas: (builder) => {
        builder
            .meshGradient({
                background: '#ede6d7',
                layers: [
                    { position: '30% 25%', from: '#f8f4ecec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 25%', from: '#f8f4eccb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grid({ color: '#8a7f68', size: '4px', opacity: 0.07 })
            .noise({ octaves: 3, opacity: 0.12, scale: 0.7 })
    },
    denim: (builder) => {
        builder
            .meshGradient({
                background: '#254981',
                layers: [
                    { position: '30% 25%', from: '#436eada1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 25%', from: '#436ead75', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 95%', from: '#132a52ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#132a52cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.22, scale: 0.9 })
    },
    cork: (builder) => {
        builder
            .meshGradient({
                background: '#be884e',
                layers: [
                    { position: '30% 25%', from: '#d9a46bec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 25%', from: '#d9a46bcb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 95%', from: '#8f5e2dec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#8f5e2dcb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.3, scale: 0.45 })
    },
    'chocolate-bar': (builder) => {
        builder
            .linearGradient({
                angle: '180deg',
                colors: [
                    { color: '#ffffff1c', position: '0%' },
                    { color: '#ffffff00', position: '9%' },
                    { color: '#00000000', position: '86%' },
                    { color: '#000000b0', position: '100%' },
                ],
                backgroundSize: '88px 60px',
            })
            .linearGradient({
                angle: '90deg',
                colors: [
                    { color: '#ffffff14', position: '0%' },
                    { color: '#ffffff00', position: '7%' },
                    { color: '#00000000', position: '90%' },
                    { color: '#000000a0', position: '100%' },
                ],
                backgroundSize: '88px 60px',
            })
            .meshGradient({
                background: '#2a140c',
                layers: [
                    { position: '30% 0%', size: '70% 95%', from: '#6b3a24', to: 'transparent' },
                    { position: '100% 100%', size: '70% 80%', from: '#0f0603', to: 'transparent' },
                ],
            })
    },
    'tartan-night': (builder) => {
        builder
            .meshGradient({
                background: '#0d1f3a',
                layers: [
                    { position: '30% 20%', size: '80% 100%', from: '#1f4a6b', to: 'transparent' },
                    { position: '100% 100%', size: '70% 80%', from: '#060d1c', to: 'transparent' },
                ],
            })
            .lines({ color: '#ffd9a0', angle: '90deg', strokeWidth: '2px', spacing: '96px', opacity: 0.6 })
            .lines({ color: '#ffd9a0', angle: '0deg', strokeWidth: '2px', spacing: '96px', opacity: 0.6 })
            .lines({ color: '#c8324a', angle: '90deg', strokeWidth: '14px', spacing: '96px', opacity: 0.55 })
            .lines({ color: '#c8324a', angle: '0deg', strokeWidth: '14px', spacing: '96px', opacity: 0.55 })
            .lines({ color: '#04101f', angle: '90deg', strokeWidth: '48px', spacing: '96px', opacity: 0.5 })
            .lines({ color: '#04101f', angle: '0deg', strokeWidth: '48px', spacing: '96px', opacity: 0.5 })
    },
    corduroy: (builder) => {
        builder
            .meshGradient({
                background: '#8a4a26',
                layers: [
                    { position: '35% 0%', size: '70% 90%', from: '#e39a5c', to: 'transparent' },
                    { position: '90% 100%', size: '80% 95%', from: '#3a180c', to: 'transparent' },
                ],
            })
            .lines({ color: '#ffe2c0', angle: '90deg', strokeWidth: '2px', spacing: '10px', opacity: 0.22 })
            .lines({ color: '#1f0a04', angle: '90deg', strokeWidth: '5px', spacing: '10px', opacity: 0.35 })
            .grain({ intensity: 1.5 })
    },
    deckchair: (builder) => {
        builder
            .meshGradient({
                background: '#fff3e0',
                layers: [
                    { position: '20% 0%', size: '80% 90%', from: '#ffffff', to: 'transparent' },
                    { position: '100% 100%', size: '70% 90%', from: '#ffd9ae', to: 'transparent' },
                ],
            })
            .lines({ color: '#ff5a3d', angle: '90deg', strokeWidth: '6px', spacing: '80px', opacity: 0.9 })
            .lines({ color: '#1f4fd8', angle: '90deg', strokeWidth: '40px', spacing: '80px', opacity: 0.9 })
    },
    'diamond-mesh': (builder) => {
        builder
            .meshGradient({
                background: '#07060f',
                layers: [
                    { position: '50% -5%', size: '38% 55%', from: '#d9ccff', to: 'transparent' },
                    { position: '50% -5%', size: '80% 105%', from: '#6b3dff', to: 'transparent' },
                ],
            })
            .lines({ color: '#07060f', angle: '60deg', strokeWidth: '2px', spacing: '18px', opacity: 0.9 })
            .lines({ color: '#07060f', angle: '120deg', strokeWidth: '2px', spacing: '18px', opacity: 0.9 })
            .vignette({ color: '#07060f', intensity: 0.8, spread: 0.7 })
    },
    'moire-ember': (builder) => {
        builder
            .meshGradient({
                background: '#0d0405',
                layers: [
                    { position: '50% 105%', size: '45% 60%', from: '#ffd08a', to: 'transparent' },
                    { position: '50% 110%', size: '90% 120%', from: '#ff3b1f', to: 'transparent' },
                ],
            })
            .lines({ color: '#0d0405', angle: '42deg', strokeWidth: '4px', spacing: '8px', opacity: 0.9 })
            .lines({ color: '#0d0405', angle: '48deg', strokeWidth: '4px', spacing: '8px', opacity: 0.9 })
    },
    'moire-silk': (builder) => {
        builder
            .meshGradient({
                background: '#04080f',
                layers: [
                    { position: '50% 45%', size: '40% 60%', from: '#d6fff4', to: 'transparent' },
                    { position: '50% 50%', size: '90% 110%', from: '#0f9fb0', to: 'transparent' },
                ],
            })
            .waves({ color: '#04080f', size: '400px', amplitude: '30px', spacing: '9px', strokeWidth: '4.5px', opacity: 0.92 })
            .waves({ color: '#04080f', size: '500px', amplitude: '30px', spacing: '9px', strokeWidth: '4.5px', opacity: 0.92 })
    },
    'woven-light': (builder) => {
        builder
            .meshGradient({
                background: '#07060c',
                layers: [
                    { position: '25% 25%', size: '55% 80%', from: '#ffb14d', to: 'transparent' },
                    { position: '80% 70%', size: '60% 85%', from: '#ff2f7e', to: 'transparent' },
                ],
            })
            .waves({ color: '#07060c', angle: '0deg', size: '96px', amplitude: '8px', spacing: '24px', strokeWidth: '14px', opacity: 0.9 })
            .waves({ color: '#07060c', angle: '90deg', size: '96px', amplitude: '8px', spacing: '24px', strokeWidth: '14px', opacity: 0.9 })
    },
    'static-flow': (builder) => {
        builder
            .meshGradient({
                background: '#07080d',
                layers: [
                    { position: '50% 0%', size: '45% 60%', from: '#ffffff', to: 'transparent' },
                    { position: '50% 0%', size: '90% 120%', from: '#4a63b8', to: 'transparent' },
                ],
            })
            .waves({ color: '#07080d', size: '420px', amplitude: '36px', spacing: '10px', strokeWidth: '6px', opacity: 0.95 })
            .lines({ color: '#07080d', angle: '90deg', strokeWidth: '4px', spacing: '9px', opacity: 0.9 })
    },
    groovy: (builder) => {
        builder
            .linearGradient({ angle: '180deg', colors: ['#f7e6c4', '#f2d7a6'] })
            .waves({ color: '#7a2a1c', size: '320px', amplitude: '38px', spacing: '150px', strokeWidth: '18px', opacity: 1 })
            .waves({ color: '#d9482b', size: '320px', amplitude: '38px', spacing: '150px', strokeWidth: '52px', opacity: 1 })
            .waves({ color: '#f0862f', size: '320px', amplitude: '38px', spacing: '150px', strokeWidth: '86px', opacity: 1 })
            .waves({ color: '#f7b844', size: '320px', amplitude: '38px', spacing: '150px', strokeWidth: '118px', opacity: 1 })
            .grain({ intensity: 1.5 })
    },
    'groovy-night': (builder) => {
        builder
            .linearGradient({ angle: '180deg', colors: ['#0a1230', '#0a1230'] })
            .waves({
                color: '#ffd9e6',
                angle: '-30deg',
                size: '340px',
                amplitude: '36px',
                spacing: '150px',
                strokeWidth: '10px',
                opacity: 1,
            })
            .waves({
                color: '#ff5f9e',
                angle: '-30deg',
                size: '340px',
                amplitude: '36px',
                spacing: '150px',
                strokeWidth: '38px',
                opacity: 1,
            })
            .waves({
                color: '#8f3dff',
                angle: '-30deg',
                size: '340px',
                amplitude: '36px',
                spacing: '150px',
                strokeWidth: '70px',
                opacity: 1,
            })
            .waves({
                color: '#2f2bd1',
                angle: '-30deg',
                size: '340px',
                amplitude: '36px',
                spacing: '150px',
                strokeWidth: '104px',
                opacity: 1,
            })
            .grain({ intensity: 1.5 })
    },
    'op-art': (builder) => {
        builder
            .meshGradient({
                background: '#f6f4ef',
                layers: [{ position: '50% 50%', size: '80% 100%', from: '#ffffff', to: 'transparent' }],
            })
            .waves({ color: '#0c0c0e', angle: '0deg', size: '260px', amplitude: '44px', spacing: '26px', strokeWidth: '13px', opacity: 1 })
    },
    'ribbon-blue': (builder) => {
        builder
            .linearGradient({ angle: '135deg', colors: ['#1a35ff', '#0a18b0'] })
            .waves({
                color: '#ffffff',
                angle: '45deg',
                size: '300px',
                amplitude: '40px',
                spacing: '110px',
                strokeWidth: '10px',
                opacity: 1,
            })
            .waves({
                color: '#7fa0ff',
                angle: '45deg',
                size: '300px',
                amplitude: '40px',
                spacing: '110px',
                strokeWidth: '44px',
                opacity: 0.55,
            })
            .grain({ intensity: 1.2 })
    },
}
