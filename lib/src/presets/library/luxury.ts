import { PresetConfig } from '../../models/index.ts'

export const luxuryPresets: Record<string, PresetConfig> = {
    velvet: (builder) => {
        builder
            .meshGradient({
                background: '#3d032b',
                layers: [
                    { position: '25% 25%', from: '#ca238060', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '25% 25%', from: '#ca238040', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '35% 35%', from: '#91065ea1', to: 'transparent', colorToPosition: '46.8%' },
                    { position: '35% 35%', from: '#91065e75', to: 'transparent', colorToPosition: '80.6%' },
                    { position: '90% 95%', from: '#16010fec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#16010fcb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1 })
            .vignette({ intensity: 0.5, spread: 0.45 })
    },
    'emerald-velvet': (builder) => {
        builder
            .meshGradient({
                background: '#00281a',
                layers: [
                    { position: '25% 25%', from: '#1bb17552', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '25% 25%', from: '#1bb17536', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '35% 35%', from: '#00623ca1', to: 'transparent', colorToPosition: '46.8%' },
                    { position: '35% 35%', from: '#00623c75', to: 'transparent', colorToPosition: '80.6%' },
                    { position: '90% 95%', from: '#000d08ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#000d08cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1 })
            .vignette({ intensity: 0.5, spread: 0.45 })
    },
    silk: (builder) => {
        builder
            .linearGradient({
                angle: '120deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff55', position: '18%' },
                    { color: '#ffffff00', position: '34%' },
                    { color: '#00000014', position: '44%' },
                    { color: '#ffffff44', position: '58%' },
                    { color: '#ffffff00', position: '72%' },
                    { color: '#ffffff33', position: '88%' },
                    { color: '#ffffff00', position: '100%' },
                ],
            })
            .meshGradient({
                background: '#ead4c1',
                layers: [
                    { position: '30% 30%', from: '#f8e9daa1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 30%', from: '#f8e9da75', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 90%', from: '#cdaa8da1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 90%', from: '#cdaa8d75', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
    },
    satin: (builder) => {
        builder
            .linearGradient({
                angle: '115deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff26', position: '20%' },
                    { color: '#ffffff00', position: '36%' },
                    { color: '#00000033', position: '46%' },
                    { color: '#ffffff1f', position: '60%' },
                    { color: '#ffffff00', position: '74%' },
                    { color: '#ffffff14', position: '90%' },
                    { color: '#ffffff00', position: '100%' },
                ],
            })
            .meshGradient({
                background: '#0e1937',
                layers: [
                    { position: '30% 30%', from: '#263c72a1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '30% 30%', from: '#263c7275', to: 'transparent', colorToPosition: '74.4%' },
                ],
            })
    },
    'champagne-silk': (builder) => {
        builder
            .linearGradient({
                angle: '125deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff66', position: '20%' },
                    { color: '#ffffff00', position: '36%' },
                    { color: '#8a6a3018', position: '46%' },
                    { color: '#ffffff4d', position: '62%' },
                    { color: '#ffffff00', position: '78%' },
                    { color: '#ffffff33', position: '92%' },
                    { color: '#ffffff00', position: '100%' },
                ],
            })
            .meshGradient({
                background: '#e9d2a0',
                layers: [
                    { position: '25% 30%', from: '#fff3d1a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '25% 30%', from: '#fff3d175', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
    },
    leather: (builder) => {
        builder
            .meshGradient({
                background: '#5e311a',
                layers: [
                    { position: '25% 25%', from: '#904f28a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '25% 25%', from: '#904f2875', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 95%', from: '#301608ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#301608cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.2, scale: 0.55 })
            .vignette({ intensity: 0.45, spread: 0.45 })
    },
    cashmere: (builder) => {
        builder
            .meshGradient({
                background: '#d8c4b0',
                layers: [
                    { position: '25% 25%', from: '#f0e4d6ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '25% 25%', from: '#f0e4d6cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 95%', from: '#b59f87ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#b59f87cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.12, scale: 0.75 })
    },
    royal: (builder) => {
        builder
            .meshGradient({
                background: '#17045a',
                layers: [
                    { position: '80% 15%', from: '#d9ae002d', to: 'transparent', colorToPosition: '25.2%' },
                    { position: '80% 15%', from: '#d9ae001c', to: 'transparent', colorToPosition: '43.4%' },
                    { position: '30% 35%', from: '#3c1ac0a1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '30% 35%', from: '#3c1ac075', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '90% 95%', from: '#0a0335ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#0a0335cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.9 })
    },
    imperial: (builder) => {
        builder
            .meshGradient({
                background: '#460104',
                layers: [
                    { position: '20% 15%', from: '#d9ae0039', to: 'transparent', colorToPosition: '27.4%' },
                    { position: '20% 15%', from: '#d9ae0024', to: 'transparent', colorToPosition: '47.1%' },
                    { position: '40% 40%', from: '#a30008a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '40% 40%', from: '#a3000875', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '90% 95%', from: '#210102ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#210102cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    bordeaux: (builder) => {
        builder
            .meshGradient({
                background: '#3e0011',
                layers: [
                    { position: '25% 20%', from: '#c1395639', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '25% 20%', from: '#c1395624', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '35% 35%', from: '#81002da1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '35% 35%', from: '#81002d75', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '90% 95%', from: '#1c0008ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#1c0008cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1 })
            .vignette({ intensity: 0.45, spread: 0.45 })
    },
    noir: (builder) => {
        builder
            .meshGradient({
                background: '#050505',
                layers: [
                    { position: '35% 30%', from: '#262626ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '35% 30%', from: '#262626cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1.5 })
            .vignette({ intensity: 0.7, spread: 0.5 })
    },
    tuxedo: (builder) => {
        builder
            .linearGradient({
                angle: '105deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '30%' },
                    { color: '#ffffff12', position: '40%' },
                    { color: '#ffffff00', position: '46%' },
                    { color: '#ffffff00', position: '54%' },
                    { color: '#ffffff12', position: '60%' },
                    { color: '#ffffff00', position: '70%' },
                    { color: '#ffffff00', position: '100%' },
                ],
            })
            .meshGradient({
                background: '#0b0b0d',
                layers: [
                    { position: '25% 20%', from: '#1f1f24ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '25% 20%', from: '#1f1f24cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    'art-deco': (builder) => {
        builder
            .meshGradient({
                background: '#15130e',
                layers: [
                    { position: '50% 115%', from: '#ebc24045', to: 'transparent', colorToPosition: '23%' },
                    { position: '50% 115%', from: '#ebc2402d', to: 'transparent', colorToPosition: '39.7%' },
                    { position: '50% 115%', from: '#cea00021', to: 'transparent', colorToPosition: '54%' },
                    { position: '50% 115%', from: '#cea00015', to: 'transparent', colorToPosition: '93%' },
                ],
            })
            .rays({ color: '#e6c35c', opacity: 0.08, count: 18, position: '50% 115%', angle: '270deg' })
            .grain({ intensity: 1 })
            .vignette({ intensity: 0.55, spread: 0.5 })
    },
    boudoir: (builder) => {
        builder
            .meshGradient({
                background: '#2c0d1a',
                layers: [
                    { position: '25% 25%', from: '#f1849e60', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '25% 25%', from: '#f1849e40', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '35% 35%', from: '#cc3069a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '35% 35%', from: '#cc306975', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '90% 95%', from: '#13040bec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#13040bcb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    spotlight: (builder) => {
        builder
            .meshGradient({
                background: '#06070b',
                layers: [
                    { position: '50% 110%', size: '120% 75%', from: '#06070b', to: 'transparent', colorFromPosition: '15%' },
                    { position: '50% 0%', size: '16% 9%', from: '#ffffffdd', to: 'transparent' },
                    { position: '50% 0%', size: '34% 40%', from: '#b9c8ff55', to: 'transparent' },
                    { position: '50% 0%', size: '75% 95%', from: '#4a5cb055', to: 'transparent' },
                ],
            })
            .conicGradient({
                position: '50% -12%',
                colors: [
                    { color: '#b9c8ff00', position: '41%' },
                    { color: '#b9c8ff12', position: '43.5%' },
                    { color: '#c9d5ff3d', position: '46.5%' },
                    { color: '#dfe7ff66', position: '49%' },
                    { color: '#dfe7ff66', position: '51%' },
                    { color: '#c9d5ff3d', position: '53.5%' },
                    { color: '#b9c8ff12', position: '56.5%' },
                    { color: '#b9c8ff00', position: '59%' },
                ],
            })
            .grain({ intensity: 0.9 })
    },
    'spotlight-slats': (builder) => {
        builder
            .meshGradient({
                background: '#06070b',
                layers: [
                    { position: '50% 110%', size: '120% 75%', from: '#06070b', to: 'transparent', colorFromPosition: '15%' },
                    { position: '50% 0%', size: '34% 40%', from: '#ffe0b055', to: 'transparent' },
                    { position: '50% 0%', size: '75% 95%', from: '#b0704a55', to: 'transparent' },
                ],
            })
            .conicGradient({
                position: '50% -12%',
                colors: [
                    { color: '#ffd9a000', position: '40%' },
                    { color: '#ffd9a033', position: '43.5%' },
                    { color: '#ffe3b888', position: '46.5%' },
                    { color: '#fff3deee', position: '49%' },
                    { color: '#fff3deee', position: '51%' },
                    { color: '#ffe3b888', position: '53.5%' },
                    { color: '#ffd9a033', position: '56.5%' },
                    { color: '#ffd9a000', position: '60%' },
                ],
            })
            .lines({ color: '#06070b', angle: '0deg', strokeWidth: '7px', spacing: '12px', opacity: 0.92 })
    },
    'spotlight-ripples': (builder) => {
        builder
            .meshGradient({
                background: '#04070f',
                layers: [
                    { position: '50% 110%', size: '120% 70%', from: '#04070f', to: 'transparent', colorFromPosition: '10%' },
                    { position: '50% 0%', size: '34% 40%', from: '#b0d0ff66', to: 'transparent' },
                    { position: '50% 0%', size: '80% 100%', from: '#3a5fd066', to: 'transparent' },
                ],
            })
            .conicGradient({
                position: '50% -12%',
                colors: [
                    { color: '#8fb8ff00', position: '39%' },
                    { color: '#8fb8ff33', position: '43%' },
                    { color: '#b8d4ff99', position: '46.5%' },
                    { color: '#ffffffee', position: '49%' },
                    { color: '#ffffffee', position: '51%' },
                    { color: '#b8d4ff99', position: '53.5%' },
                    { color: '#8fb8ff33', position: '57%' },
                    { color: '#8fb8ff00', position: '61%' },
                ],
            })
            .waves({ color: '#04070f', size: '200px', amplitude: '14px', spacing: '12px', strokeWidth: '7px', opacity: 0.94 })
    },
    'gold-thread': (builder) => {
        builder
            .meshGradient({
                background: '#0a0805',
                layers: [
                    { position: '78% 12%', size: '30% 45%', from: '#fff2c4', to: 'transparent' },
                    { position: '72% 20%', size: '70% 100%', from: '#c9932e', to: 'transparent' },
                    { position: '5% 100%', size: '50% 60%', from: '#7a4d12', to: 'transparent' },
                ],
            })
            .lines({ color: '#0a0805', angle: '125deg', strokeWidth: '12px', spacing: '14px', opacity: 0.97 })
    },
    'gold-silk': (builder) => {
        builder
            .meshGradient({
                background: '#0b0804',
                layers: [
                    { position: '35% 25%', size: '35% 50%', from: '#fff3c9', to: 'transparent' },
                    { position: '45% 40%', size: '85% 105%', from: '#b87d1f', to: 'transparent' },
                ],
            })
            .waves({
                color: '#0b0804',
                angle: '-30deg',
                size: '640px',
                amplitude: '62px',
                spacing: '11px',
                strokeWidth: '6px',
                opacity: 0.94,
            })
    },
    'silk-lines': (builder) => {
        builder
            .meshGradient({
                background: '#0c0616',
                layers: [
                    { position: '70% 30%', size: '35% 50%', from: '#ffc2e6', to: 'transparent' },
                    { position: '62% 40%', size: '75% 95%', from: '#c02bd6', to: 'transparent' },
                    { position: '10% 90%', size: '65% 80%', from: '#3a2bff', to: 'transparent' },
                ],
            })
            .waves({
                color: '#0c0616',
                angle: '-24deg',
                size: '560px',
                amplitude: '52px',
                spacing: '14px',
                strokeWidth: '7px',
                opacity: 0.92,
            })
    },
    'stage-curtain': (builder) => {
        builder
            .linearGradient({
                angle: '90deg',
                colors: [
                    { color: '#000000aa', position: '0%' },
                    { color: '#ff6a7a55', position: '35%' },
                    { color: '#ffffff22', position: '50%' },
                    { color: '#00000022', position: '70%' },
                    { color: '#000000aa', position: '100%' },
                ],
                backgroundSize: '56px 100%',
            })
            .meshGradient({
                background: '#1c0206',
                layers: [
                    { position: '50% 30%', size: '55% 85%', from: '#e8203f', to: 'transparent' },
                    { position: '50% 20%', size: '95% 120%', from: '#7a0a1c', to: 'transparent' },
                ],
            })
            .lines({ color: '#1c0206', angle: '90deg', strokeWidth: '1px', spacing: '7px', opacity: 0.35 })
            .vignette({ color: '#0d0103', intensity: 0.8, spread: 0.6 })
    },
}
