import { PresetConfig } from '../../models/index.ts'

export const motionPresets: Record<string, PresetConfig> = {
    'lava-lamp': (builder) => {
        builder
            .meshGradient({
                background: '#1b0229',
                layers: [
                    { position: '20% 30%', from: '#ff4b1ba1', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '20% 30%', from: '#ff4b1b75', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '75% 65%', from: '#ff0086a1', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '75% 65%', from: '#ff008675', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '55% 20%', from: '#ffaf157e', to: 'transparent', colorToPosition: '25.2%' },
                    { position: '55% 20%', from: '#ffaf1557', to: 'transparent', colorToPosition: '43.4%' },
                ],
            })
            .breathe({ duration: '5s' })
    },
    'aurora-dream': (builder) => {
        builder
            .meshGradient({
                background: '#020a16',
                layers: [
                    { position: '20% 20%', from: '#00dac37e', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '20% 20%', from: '#00dac357', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '80% 30%', from: '#7c4fff7e', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 30%', from: '#7c4fff57', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '50% 100%', from: '#ff33a460', to: 'transparent', colorToPosition: '36%' },
                    { position: '50% 100%', from: '#ff33a440', to: 'transparent', colorToPosition: '62%' },
                ],
            })
            .aurora({ duration: '8s' })
    },
    'aurora-australis': (builder) => {
        builder
            .meshGradient({
                background: '#020a16',
                layers: [
                    { position: '15% 25%', from: '#ff33a47e', to: 'transparent', colorToPosition: '36%' },
                    { position: '15% 25%', from: '#ff33a457', to: 'transparent', colorToPosition: '62%' },
                    { position: '50% 10%', from: '#00dac37e', to: 'transparent', colorToPosition: '36%' },
                    { position: '50% 10%', from: '#00dac357', to: 'transparent', colorToPosition: '62%' },
                    { position: '85% 35%', from: '#7c4fff6f', to: 'transparent', colorToPosition: '36%' },
                    { position: '85% 35%', from: '#7c4fff4b', to: 'transparent', colorToPosition: '62%' },
                    { position: '50% 110%', from: '#01060eec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '50% 110%', from: '#01060ecb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .aurora({ duration: '9s' })
    },
    bioluminescence: (builder) => {
        builder
            .meshGradient({
                background: '#000b16',
                layers: [
                    { position: '25% 70%', from: '#00ffcf7e', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '25% 70%', from: '#00ffcf57', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '75% 30%', from: '#0071ff7e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '75% 30%', from: '#0071ff57', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '60% 85%', from: '#61ffaa60', to: 'transparent', colorToPosition: '21.6%' },
                    { position: '60% 85%', from: '#61ffaa40', to: 'transparent', colorToPosition: '37.2%' },
                ],
            })
            .aurora({ duration: '10s' })
    },
    'breathing-nebula': (builder) => {
        builder
            .meshGradient({
                background: '#0b031a',
                layers: [
                    { position: '35% 40%', from: '#eb2d8b7e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '35% 40%', from: '#eb2d8b57', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '70% 35%', from: '#6e11e37e', to: 'transparent', colorToPosition: '36%' },
                    { position: '70% 35%', from: '#6e11e357', to: 'transparent', colorToPosition: '62%' },
                    { position: '60% 85%', from: '#00b7d86f', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '60% 85%', from: '#00b7d84b', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .breathe({ duration: '16s' })
    },
    'ocean-drift': (builder) => {
        builder
            .linearGradient({
                angle: '135deg',
                colors: [
                    { color: '#021a33', position: '0%' },
                    { color: '#0a6ebd', position: '30%' },
                    { color: '#3fc1e8', position: '50%' },
                    { color: '#0a6ebd', position: '70%' },
                    { color: '#021a33', position: '100%' },
                ],
                backgroundSize: '300% 300%',
            })
            .drift({ duration: '14s' })
    },
    'rainbow-drift': (builder) => {
        builder
            .linearGradient({
                angle: '135deg',
                colors: [
                    { color: '#ff9aa2', position: '0%' },
                    { color: '#ffdac1', position: '20%' },
                    { color: '#e2f0cb', position: '40%' },
                    { color: '#b5ead7', position: '60%' },
                    { color: '#c7ceea', position: '80%' },
                    { color: '#ff9aa2', position: '100%' },
                ],
                backgroundSize: '300% 300%',
            })
            .drift({ duration: '12s' })
    },
    'sunset-drift': (builder) => {
        builder
            .linearGradient({
                angle: '135deg',
                colors: [
                    { color: '#2b1055', position: '0%' },
                    { color: '#e0457b', position: '30%' },
                    { color: '#ff9a5a', position: '50%' },
                    { color: '#e0457b', position: '70%' },
                    { color: '#2b1055', position: '100%' },
                ],
                backgroundSize: '300% 300%',
            })
            .drift({ duration: '12s' })
    },
    'molten-gold': (builder) => {
        builder
            .linearGradient({
                angle: '90deg',
                colors: [
                    { color: '#8f6517', position: '0%' },
                    { color: '#d1a441', position: '30%' },
                    { color: '#fff1b8', position: '50%' },
                    { color: '#d1a441', position: '70%' },
                    { color: '#8f6517', position: '100%' },
                ],
                backgroundSize: '200% 100%',
            })
            .shimmer({ duration: '4s' })
    },
    'liquid-silver': (builder) => {
        builder
            .linearGradient({
                angle: '90deg',
                colors: [
                    { color: '#7c8288', position: '0%' },
                    { color: '#c3c8cd', position: '30%' },
                    { color: '#ffffff', position: '50%' },
                    { color: '#c3c8cd', position: '70%' },
                    { color: '#7c8288', position: '100%' },
                ],
                backgroundSize: '200% 100%',
            })
            .shimmer({ duration: '4s' })
    },
    skeleton: (builder) => {
        builder
            .linearGradient({
                angle: '90deg',
                colors: [
                    { color: '#1e293b', position: '0%' },
                    { color: '#1e293b', position: '30%' },
                    { color: '#334155', position: '50%' },
                    { color: '#1e293b', position: '70%' },
                    { color: '#1e293b', position: '100%' },
                ],
                backgroundSize: '200% 100%',
            })
            .shimmer({ duration: '2s' })
    },
    ember: (builder) => {
        builder
            .meshGradient({
                background: '#160301',
                layers: [
                    { position: '50% 110%', from: '#ffaf157e', to: 'transparent', colorToPosition: '21.6%' },
                    { position: '50% 110%', from: '#ffaf1557', to: 'transparent', colorToPosition: '37.2%' },
                    { position: '50% 115%', from: '#ff3100a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '50% 115%', from: '#ff310075', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '50% 120%', from: '#8200007e', to: 'transparent', colorToPosition: '57.6%' },
                    { position: '50% 120%', from: '#82000057', to: 'transparent', colorToPosition: '99.2%' },
                ],
            })
            .grain({ intensity: 1.2 })
            .aurora({ duration: '6s' })
    },
    'laser-rain': (builder) => {
        builder
            .meshGradient({
                background: '#020810',
                layers: [
                    { position: '50% 110%', size: '75% 70%', from: '#00b3ff99', to: 'transparent' },
                    { position: '50% 0%', size: '80% 60%', from: '#0a2f5caa', to: 'transparent' },
                ],
            })
            .lines({ color: '#8fe9ff', angle: '100deg', strokeWidth: '1px', spacing: '37px', opacity: 0.55 })
            .lines({ color: '#3fb8ff', angle: '100deg', strokeWidth: '2px', spacing: '61px', opacity: 0.35 })
            .lines({ color: '#ffffff', angle: '100deg', strokeWidth: '1px', spacing: '149px', opacity: 0.8 })
            .vignette({ color: '#020810', intensity: 0.9, spread: 0.75 })
            .drift({ duration: '30s', target: 'patterns' })
    },
    'neon-current': (builder) => {
        builder
            .meshGradient({
                background: '#0a0312',
                layers: [{ position: '50% 50%', size: '80% 90%', from: '#3a0a4a', to: 'transparent' }],
            })
            .waves({ color: '#ffe3f6', size: '260px', amplitude: '24px', spacing: '84px', strokeWidth: '2px', opacity: 1 })
            .waves({ color: '#ff4fc3', size: '260px', amplitude: '24px', spacing: '84px', strokeWidth: '6px', opacity: 0.7 })
            .waves({ color: '#ff2fb0', size: '260px', amplitude: '24px', spacing: '84px', strokeWidth: '14px', opacity: 0.25 })
            .waves({ color: '#ff2fb0', size: '260px', amplitude: '24px', spacing: '84px', strokeWidth: '26px', opacity: 0.14 })
            .waves({ color: '#ff2fb0', size: '260px', amplitude: '24px', spacing: '84px', strokeWidth: '42px', opacity: 0.08 })
            .vignette({ color: '#0a0312', intensity: 0.8, spread: 0.6 })
            .drift({ duration: '40s', target: 'patterns' })
    },
    'ocean-lines': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#c9f5ff', position: '0%' },
                    { color: '#2fa8e0', position: '25%' },
                    { color: '#0f4fa8', position: '55%' },
                    { color: '#04123a', position: '100%' },
                ],
            })
            .waves({ color: '#021030', size: '280px', amplitude: '16px', spacing: '20px', strokeWidth: '11px', opacity: 0.55 })
            .drift({ duration: '60s', target: 'patterns' })
    },
    'blush-waves': (builder) => {
        builder
            .linearGradient({
                angle: '170deg',
                colors: [
                    { color: '#ffe3dc', position: '0%' },
                    { color: '#ffb3c4', position: '55%' },
                    { color: '#ff8fb8', position: '100%' },
                ],
            })
            .waves({ color: '#ffffff', size: '260px', amplitude: '22px', spacing: '72px', strokeWidth: '18px', opacity: 0.35 })
            .waves({ color: '#ffffff', size: '260px', amplitude: '22px', spacing: '72px', strokeWidth: '44px', opacity: 0.25 })
            .drift({ duration: '50s', target: 'patterns' })
    },
    'gentle-sea': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#f4f7ff', position: '0%' },
                    { color: '#f4f7ff', position: '60%' },
                    { color: '#a9c8f7', position: '60%' },
                    { color: '#7398e0', position: '100%' },
                ],
            })
            .waves({
                color: '#f4f7ff',
                size: '520px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '150px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#f4f7ff',
                size: '400px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '214px',
                opacity: 0.55,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#f4f7ff',
                size: '460px',
                amplitude: '16px',
                spacing: '400px',
                strokeWidth: '280px',
                opacity: 0.4,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#f4f7ff',
                size: '340px',
                amplitude: '12px',
                spacing: '400px',
                strokeWidth: '340px',
                opacity: 0.3,
                backgroundSize: 'auto 100%',
            })
            .drift({ duration: '40s', target: 'patterns' })
    },
    'pastel-tide': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#fff7fb', position: '0%' },
                    { color: '#fff7fb', position: '60%' },
                    { color: '#ffc3d8', position: '60%' },
                    { color: '#b9a2ec', position: '100%' },
                ],
            })
            .waves({
                color: '#fff7fb',
                size: '480px',
                amplitude: '16px',
                spacing: '400px',
                strokeWidth: '190px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#fff7fb',
                size: '380px',
                amplitude: '16px',
                spacing: '400px',
                strokeWidth: '256px',
                opacity: 0.5,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#fff7fb',
                size: '440px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '324px',
                opacity: 0.35,
                backgroundSize: 'auto 100%',
            })
            .drift({ duration: '50s', target: 'patterns' })
    },
}
