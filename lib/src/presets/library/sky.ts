import { PresetConfig } from '../../models/index.ts'

export const skyPresets: Record<string, PresetConfig> = {
    dawn: (builder) => {
        builder
            .meshGradient({
                background: 'transparent',
                layers: [
                    { position: '70% 100%', from: '#fff4dd7e', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '70% 100%', from: '#fff4dd57', to: 'transparent', colorToPosition: '49.6%' },
                ],
            })
            .linearGradient({
                angle: '180deg',
                colors: [
                    { color: '#1d2a5c', position: '0%' },
                    { color: '#5b5fa8', position: '32%' },
                    { color: '#d99ab8', position: '64%' },
                    { color: '#ffd6b5', position: '86%' },
                    { color: '#fff1dc', position: '100%' },
                ],
            })
    },
    morning: (builder) => {
        builder
            .meshGradient({
                background: 'transparent',
                layers: [
                    { position: '80% 15%', from: '#ffffffa1', to: 'transparent', colorToPosition: '25.2%' },
                    { position: '80% 15%', from: '#ffffff75', to: 'transparent', colorToPosition: '43.4%' },
                    { position: '20% 90%', from: '#fff3cb6f', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '20% 90%', from: '#fff3cb4b', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .linearGradient({
                angle: '180deg',
                colors: [
                    { color: '#7ec3f2', position: '0%' },
                    { color: '#b9defa', position: '55%' },
                    { color: '#fdf1e2', position: '100%' },
                ],
            })
    },
    'golden-hour': (builder) => {
        builder
            .meshGradient({
                background: '#ffaa21',
                layers: [
                    { position: '75% 70%', from: '#fff6d0ec', to: 'transparent', colorToPosition: '21.6%' },
                    { position: '75% 70%', from: '#fff6d0cb', to: 'transparent', colorToPosition: '37.2%' },
                    { position: '70% 65%', from: '#ffe18ca1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '70% 65%', from: '#ffe18c75', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '10% 10%', from: '#ff7450a1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '10% 10%', from: '#ff745075', to: 'transparent', colorToPosition: '74.4%' },
                ],
            })
            .grain({ intensity: 0.6 })
    },
    sunrise: (builder) => {
        builder.linearGradient({
            colors: [
                { color: '#FFE5D9', position: '0%' },
                { color: '#FFCDB6', position: '35%' },
                { color: '#FFB7A3', position: '55%' },
                { color: '#BFD8F2', position: '100%' },
            ],
            direction: 'to bottom',
        })
    },
    sunset: (builder) => {
        builder
            .meshGradient({
                background: 'transparent',
                layers: [
                    { position: '50% 92%', from: '#fff1aea1', to: 'transparent', colorToPosition: '20.2%' },
                    { position: '50% 92%', from: '#fff1ae75', to: 'transparent', colorToPosition: '34.7%' },
                ],
            })
            .linearGradient({
                angle: '180deg',
                colors: [
                    { color: '#2b1055', position: '0%' },
                    { color: '#7b2f8e', position: '26%' },
                    { color: '#e0457b', position: '52%' },
                    { color: '#ff9a5a', position: '74%' },
                    { color: '#ffd28a', position: '100%' },
                ],
            })
            .grain({ intensity: 0.6 })
    },
    dusk: (builder) => {
        builder
            .linearGradient({
                angle: '180deg',
                colors: [
                    { color: '#0f1b3d', position: '0%' },
                    { color: '#3a2f6b', position: '36%' },
                    { color: '#8a4f8e', position: '64%' },
                    { color: '#e0837a', position: '86%' },
                    { color: '#f6b48f', position: '100%' },
                ],
            })
            .grain({ intensity: 0.6 })
    },
    twilight: (builder) => {
        builder
            .linearGradient({
                angle: '180deg',
                colors: [
                    { color: '#0b1026', position: '0%' },
                    { color: '#1f2a5a', position: '40%' },
                    { color: '#4b3f8f', position: '72%' },
                    { color: '#9a6fb0', position: '100%' },
                ],
            })
            .stars({ color: '#ffffffcc', count: 18, seed: 7, strokeWidth: '1.5px' })
    },
    'blue-hour': (builder) => {
        builder
            .meshGradient({
                background: 'transparent',
                layers: [
                    { position: '50% 110%', from: '#ffd49f39', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '50% 110%', from: '#ffd49f24', to: 'transparent', colorToPosition: '49.6%' },
                ],
            })
            .linearGradient({
                angle: '180deg',
                colors: [
                    { color: '#0a1a3a', position: '0%' },
                    { color: '#1e3c72', position: '45%' },
                    { color: '#3f6bb0', position: '76%' },
                    { color: '#8fb3e0', position: '100%' },
                ],
            })
    },
    afterglow: (builder) => {
        builder
            .meshGradient({
                background: '#3c184f',
                layers: [
                    { position: '50% 110%', from: '#ffaf7fa1', to: 'transparent', colorToPosition: '25.2%' },
                    { position: '50% 110%', from: '#ffaf7f75', to: 'transparent', colorToPosition: '43.4%' },
                    { position: '50% 115%', from: '#ff6f48a1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '50% 115%', from: '#ff6f4875', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '10% 20%', from: '#ab2d7da1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '10% 20%', from: '#ab2d7d75', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.8 })
    },
    midnight: (builder) => {
        builder
            .meshGradient({
                background: '#04060f',
                layers: [
                    { position: '75% 20%', from: '#292c7245', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '75% 20%', from: '#292c722d', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '25% 30%', from: '#121b3ea1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '25% 30%', from: '#121b3e75', to: 'transparent', colorToPosition: '74.4%' },
                ],
            })
            .grain({ intensity: 0.9 })
    },
    'starry-night': (builder) => {
        builder
            .meshGradient({
                background: '#050818',
                layers: [
                    { position: '85% 15%', from: '#3c1a6360', to: 'transparent', colorToPosition: '36%' },
                    { position: '85% 15%', from: '#3c1a6340', to: 'transparent', colorToPosition: '62%' },
                    { position: '20% 80%', from: '#192360a1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '20% 80%', from: '#19236075', to: 'transparent', colorToPosition: '74.4%' },
                ],
            })
            .stars({ count: 40, seed: 42, strokeWidth: '1.9px', opacity: 1 })
    },
    storm: (builder) => {
        builder
            .meshGradient({
                background: '#19202e',
                layers: [
                    { position: '70% 25%', from: '#c7d6ff2d', to: 'transparent', colorToPosition: '18%' },
                    { position: '70% 25%', from: '#c7d6ff1c', to: 'transparent', colorToPosition: '31%' },
                    { position: '30% 30%', from: '#38445ba1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '30% 30%', from: '#38445b75', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '80% 100%', from: '#0b1019ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 100%', from: '#0b1019cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1.3 })
            .vignette({ intensity: 0.5, spread: 0.45 })
    },
    fog: (builder) => {
        builder
            .meshGradient({
                background: '#c4c9ce',
                layers: [
                    { position: '30% 30%', from: '#f4f6f8cf', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 30%', from: '#f4f6f8a4', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '80% 60%', from: '#e6e9ecb6', to: 'transparent', colorToPosition: '36%' },
                    { position: '80% 60%', from: '#e6e9ec88', to: 'transparent', colorToPosition: '62%' },
                    { position: '95% 100%', from: '#a2abb47e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '95% 100%', from: '#a2abb457', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .grain({ intensity: 0.8 })
    },
    rain: (builder) => {
        builder
            .meshGradient({
                background: '#2a3a4e',
                layers: [
                    { position: '30% 10%', from: '#86a4c445', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '30% 10%', from: '#86a4c42d', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '40% 40%', from: '#4b6a8aa1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '40% 40%', from: '#4b6a8a75', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '90% 100%', from: '#17212eec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 100%', from: '#17212ecb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.1, scale: 0.8 })
    },
    snowfall: (builder) => {
        builder
            .meshGradient({
                background: '#acbfd6',
                layers: [
                    { position: '30% 20%', from: '#eef4fbb6', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 20%', from: '#eef4fb88', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 100%', from: '#8ba3c1a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 100%', from: '#8ba3c175', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .stars({ count: 36, seed: 11, strokeWidth: '2.7px', opacity: 1 })
    },
    overcast: (builder) => {
        builder
            .meshGradient({
                background: '#8994a1',
                layers: [
                    { position: '30% 15%', from: '#dde2e7a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 15%', from: '#dde2e775', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '80% 40%', from: '#c2cad27e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '80% 40%', from: '#c2cad257', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '90% 110%', from: '#5e6874ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 110%', from: '#5e6874cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.8 })
    },
    monsoon: (builder) => {
        builder
            .meshGradient({
                background: '#183937',
                layers: [
                    { position: '25% 15%', from: '#74a7a045', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '25% 15%', from: '#74a7a02d', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '40% 40%', from: '#356c67a1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '40% 40%', from: '#356c6775', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '90% 100%', from: '#091c1bec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 100%', from: '#091c1bcb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    rainbow: (builder) => {
        builder
            .meshGradient({
                background: 'transparent',
                layers: [
                    { position: '50% 50%', from: '#ffffff7e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '50% 50%', from: '#ffffff57', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .linearGradient({
                angle: '120deg',
                colors: [
                    { color: '#ff9aa2', position: '0%' },
                    { color: '#ffb7a5', position: '17%' },
                    { color: '#ffdac1', position: '33%' },
                    { color: '#e2f0cb', position: '50%' },
                    { color: '#b5ead7', position: '67%' },
                    { color: '#c7ceea', position: '83%' },
                    { color: '#d9c2f0', position: '100%' },
                ],
            })
    },
    horizon: (builder) => {
        builder
            .meshGradient({
                background: 'transparent',
                layers: [
                    { position: '50% 50%', from: '#ffffffa1', to: 'transparent', colorToPosition: '21.6%' },
                    { position: '50% 50%', from: '#ffffff75', to: 'transparent', colorToPosition: '37.2%' },
                ],
            })
            .linearGradient({
                angle: '180deg',
                colors: [
                    { color: '#9fd3ff', position: '0%' },
                    { color: '#d6ecff', position: '46%' },
                    { color: '#fff3e3', position: '52%' },
                    { color: '#ffd8b0', position: '64%' },
                    { color: '#f2a07b', position: '100%' },
                ],
            })
    },
    'cloud-nine': (builder) => {
        builder.meshGradient({
            background: '#c5e3ff',
            layers: [
                { position: '20% 30%', from: '#ffffffcf', to: 'transparent', colorToPosition: '28.8%' },
                { position: '20% 30%', from: '#ffffffa4', to: 'transparent', colorToPosition: '49.6%' },
                { position: '75% 20%', from: '#ffffffb6', to: 'transparent', colorToPosition: '28.8%' },
                { position: '75% 20%', from: '#ffffff88', to: 'transparent', colorToPosition: '49.6%' },
                { position: '60% 85%', from: '#f1e5ffa1', to: 'transparent', colorToPosition: '36%' },
                { position: '60% 85%', from: '#f1e5ff75', to: 'transparent', colorToPosition: '62%' },
                { position: '10% 90%', from: '#ffffffa1', to: 'transparent', colorToPosition: '28.8%' },
                { position: '10% 90%', from: '#ffffff75', to: 'transparent', colorToPosition: '49.6%' },
            ],
        })
    },
    solstice: (builder) => {
        builder
            .meshGradient({
                background: '#ff9447',
                layers: [
                    { position: '30% 25%', from: '#ffdf78b6', to: 'transparent', colorToPosition: '36%' },
                    { position: '30% 25%', from: '#ffdf7888', to: 'transparent', colorToPosition: '62%' },
                    { position: '85% 80%', from: '#ff4b79a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 80%', from: '#ff4b7975', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '80% 15%', from: '#ffcf9fec', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '80% 15%', from: '#ffcf9fcb', to: 'transparent', colorToPosition: '49.6%' },
                ],
            })
            .grain({ intensity: 0.6 })
    },
}
