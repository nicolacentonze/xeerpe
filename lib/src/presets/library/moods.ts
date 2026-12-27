import { PresetConfig } from '../../models/index.ts'

export const moodPresets: Record<string, PresetConfig> = {
    spring: (builder) => {
        builder.meshGradient({
            background: '#e9f8d5',
            layers: [
                { position: '15% 20%', from: '#ffd4e8b6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '15% 20%', from: '#ffd4e888', to: 'transparent', colorToPosition: '68.2%' },
                { position: '85% 85%', from: '#b8ed95b6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '85% 85%', from: '#b8ed9588', to: 'transparent', colorToPosition: '68.2%' },
                { position: '85% 15%', from: '#fff4aea1', to: 'transparent', colorToPosition: '32.4%' },
                { position: '85% 15%', from: '#fff4ae75', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
    summer: (builder) => {
        builder.meshGradient({
            background: '#ffc700',
            layers: [
                { position: '85% 10%', from: '#fff1aeb6', to: 'transparent', colorToPosition: '36%' },
                { position: '85% 10%', from: '#fff1ae88', to: 'transparent', colorToPosition: '62%' },
                { position: '5% 95%', from: '#ff753ba1', to: 'transparent', colorToPosition: '43.2%' },
                { position: '5% 95%', from: '#ff753b75', to: 'transparent', colorToPosition: '74.4%' },
                { position: '100% 100%', from: '#ff35756f', to: 'transparent', colorToPosition: '32.4%' },
                { position: '100% 100%', from: '#ff35754b', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
    harvest: (builder) => {
        builder
            .meshGradient({
                background: '#bd5f00',
                layers: [
                    { position: '20% 20%', from: '#f8bf24a1', to: 'transparent', colorToPosition: '36%' },
                    { position: '20% 20%', from: '#f8bf2475', to: 'transparent', colorToPosition: '62%' },
                    { position: '85% 85%', from: '#922000a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 85%', from: '#92200075', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '75% 25%', from: '#f283117e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '75% 25%', from: '#f2831157', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    winter: (builder) => {
        builder.meshGradient({
            background: '#dee9f5',
            layers: [
                { position: '25% 25%', from: '#ffffffec', to: 'transparent', colorToPosition: '36%' },
                { position: '25% 25%', from: '#ffffffcb', to: 'transparent', colorToPosition: '62%' },
                { position: '85% 85%', from: '#a5c4e5a1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '85% 85%', from: '#a5c4e575', to: 'transparent', colorToPosition: '68.2%' },
                { position: '85% 15%', from: '#cdd9ffa1', to: 'transparent', colorToPosition: '32.4%' },
                { position: '85% 15%', from: '#cdd9ff75', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
    serenity: (builder) => {
        builder.meshGradient({
            background: '#c7d8f4',
            layers: [
                { position: '25% 25%', from: '#eff4ffb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '25% 25%', from: '#eff4ff88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '85% 85%', from: '#fcc8cfa1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '85% 85%', from: '#fcc8cf75', to: 'transparent', colorToPosition: '68.2%' },
                { position: '85% 15%', from: '#a5c1f2a1', to: 'transparent', colorToPosition: '32.4%' },
                { position: '85% 15%', from: '#a5c1f275', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
    zen: (builder) => {
        builder
            .meshGradient({
                background: '#e8e4d6',
                layers: [
                    { position: '30% 30%', from: '#f7f5eeec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 30%', from: '#f7f5eecb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 90%', from: '#b8c5a4a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 90%', from: '#b8c5a475', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.08, scale: 0.7 })
    },
    calm: (builder) => {
        builder.meshGradient({
            background: '#bcdad7',
            layers: [
                { position: '25% 25%', from: '#eef7f5b6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '25% 25%', from: '#eef7f588', to: 'transparent', colorToPosition: '68.2%' },
                { position: '90% 90%', from: '#89bacda1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '90% 90%', from: '#89bacd75', to: 'transparent', colorToPosition: '68.2%' },
            ],
        })
    },
    euphoria: (builder) => {
        builder.meshGradient({
            background: '#ff33a4',
            layers: [
                { position: '10% 15%', from: '#ffd000a1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '10% 15%', from: '#ffd00075', to: 'transparent', colorToPosition: '68.2%' },
                { position: '90% 85%', from: '#7d4fffa1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '90% 85%', from: '#7d4fff75', to: 'transparent', colorToPosition: '68.2%' },
                { position: '85% 15%', from: '#ff8249a1', to: 'transparent', colorToPosition: '32.4%' },
                { position: '85% 15%', from: '#ff824975', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
    romance: (builder) => {
        builder
            .meshGradient({
                background: '#81103b',
                layers: [
                    { position: '25% 20%', from: '#ff98b37e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '25% 20%', from: '#ff98b357', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '35% 40%', from: '#e20a69a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '35% 40%', from: '#e20a6975', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '90% 95%', from: '#3e041cec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#3e041ccb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.8 })
    },
    mystic: (builder) => {
        builder
            .meshGradient({
                background: '#150832',
                layers: [
                    { position: '80% 20%', from: '#2ef6d660', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '80% 20%', from: '#2ef6d640', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '30% 40%', from: '#6d2fe2a1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '30% 40%', from: '#6d2fe275', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '70% 95%', from: '#cb2d9f60', to: 'transparent', colorToPosition: '36%' },
                    { position: '70% 95%', from: '#cb2d9f40', to: 'transparent', colorToPosition: '62%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    nostalgia: (builder) => {
        builder
            .meshGradient({
                background: '#e8b59a',
                layers: [
                    { position: '25% 25%', from: '#fadec3a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '25% 25%', from: '#fadec375', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 90%', from: '#bf7589a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 90%', from: '#bf758975', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '85% 15%', from: '#f7c7907e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '85% 15%', from: '#f7c79057', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .grain({ intensity: 1.2 })
            .vignette({ color: '#5a2e2e', intensity: 0.3, spread: 0.5 })
    },
    wanderlust: (builder) => {
        builder
            .meshGradient({
                background: '#055a8c',
                layers: [
                    { position: '0% 0%', from: '#ffaf7fa1', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '0% 0%', from: '#ffaf7f75', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '45% 55%', from: '#35b5cfa1', to: 'transparent', colorToPosition: '36%' },
                    { position: '45% 55%', from: '#35b5cf75', to: 'transparent', colorToPosition: '62%' },
                    { position: '100% 100%', from: '#002b4fec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '100% 100%', from: '#002b4fcb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.6 })
    },
    'night-blinds': (builder) => {
        builder
            .meshGradient({
                background: '#0b0706',
                layers: [
                    { position: '80% 15%', size: '32% 48%', from: '#ffe3b0', to: 'transparent' },
                    { position: '76% 22%', size: '70% 95%', from: '#ff7d2e', to: 'transparent' },
                    { position: '20% 105%', size: '70% 75%', from: '#7a1f3f', to: 'transparent' },
                ],
            })
            .lines({ color: '#0b0706', angle: '6deg', strokeWidth: '14px', spacing: '20px', opacity: 0.94 })
            .vignette({ color: '#0b0706', intensity: 0.7, spread: 0.6 })
    },
}
