import { PresetConfig } from '../../models/index.ts'

export const foodPresets: Record<string, PresetConfig> = {
    chocolate: (builder) => {
        builder
            .linearGradient({
                angle: '115deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff15', position: '45%' },
                    { color: '#ffffff00', position: '78%' },
                    { color: '#ffffff00', position: '100%' },
                ],
            })
            .meshGradient({
                background: '#2c1309',
                layers: [
                    { position: '22% 18%', from: '#904f297e', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '22% 18%', from: '#904f2957', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '30% 28%', from: '#5f2b15a1', to: 'transparent', colorToPosition: '46.8%' },
                    { position: '30% 28%', from: '#5f2b1575', to: 'transparent', colorToPosition: '80.6%' },
                    { position: '85% 90%', from: '#1b0a05ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 90%', from: '#1b0a05cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1.2 })
    },
    'dark-chocolate': (builder) => {
        builder
            .linearGradient({
                angle: '115deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff15', position: '45%' },
                    { color: '#ffffff00', position: '78%' },
                    { color: '#ffffff00', position: '100%' },
                ],
            })
            .meshGradient({
                background: '#130804',
                layers: [
                    { position: '24% 20%', from: '#5e2d1a7e', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '24% 20%', from: '#5e2d1a57', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '30% 30%', from: '#3d1a0ea1', to: 'transparent', colorToPosition: '46.8%' },
                    { position: '30% 30%', from: '#3d1a0e75', to: 'transparent', colorToPosition: '80.6%' },
                ],
            })
            .grain({ intensity: 1.2 })
            .vignette({ intensity: 0.5, spread: 0.4 })
    },
    'milk-chocolate': (builder) => {
        builder
            .linearGradient({
                angle: '115deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff15', position: '45%' },
                    { color: '#ffffff00', position: '78%' },
                    { color: '#ffffff00', position: '100%' },
                ],
            })
            .meshGradient({
                background: '#6f3c1e',
                layers: [
                    { position: '22% 18%', from: '#c887547e', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '22% 18%', from: '#c8875457', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '30% 30%', from: '#a05f36a1', to: 'transparent', colorToPosition: '46.8%' },
                    { position: '30% 30%', from: '#a05f3675', to: 'transparent', colorToPosition: '80.6%' },
                    { position: '88% 92%', from: '#42200fec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '88% 92%', from: '#42200fcb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    'white-chocolate': (builder) => {
        builder
            .linearGradient({
                angle: '115deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff4c', position: '45%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#f3e4c9',
                layers: [
                    { position: '25% 22%', from: '#fffaeeec', to: 'transparent', colorToPosition: '36%' },
                    { position: '25% 22%', from: '#fffaeecb', to: 'transparent', colorToPosition: '62%' },
                    { position: '85% 85%', from: '#e6ca9e7e', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 85%', from: '#e6ca9e57', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '70% 30%', from: '#faecd2ec', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '70% 30%', from: '#faecd2cb', to: 'transparent', colorToPosition: '49.6%' },
                ],
            })
            .grain({ intensity: 0.6 })
    },
    'mint-chocolate': (builder) => {
        builder
            .meshGradient({
                background: 'transparent',
                layers: [
                    { position: '18% 18%', from: '#edfff8a1', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '18% 18%', from: '#edfff875', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '82% 80%', from: '#6f422a7e', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '82% 80%', from: '#6f422a57', to: 'transparent', colorToPosition: '49.6%' },
                ],
            })
            .linearGradient({
                angle: '135deg',
                colors: [
                    { color: '#c4f2df', position: '0%' },
                    { color: '#93dcc1', position: '42%' },
                    { color: '#4a2c1e', position: '58%' },
                    { color: '#1f120c', position: '100%' },
                ],
            })
            .grain({ intensity: 0.9 })
    },
    caramel: (builder) => {
        builder
            .linearGradient({
                angle: '115deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff26', position: '45%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#af5d00',
                layers: [
                    { position: '22% 20%', from: '#fcc069a1', to: 'transparent', colorToPosition: '30.2%' },
                    { position: '22% 20%', from: '#fcc06975', to: 'transparent', colorToPosition: '52.1%' },
                    { position: '35% 35%', from: '#e79d36a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '35% 35%', from: '#e79d3675', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '90% 92%', from: '#733600ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 92%', from: '#733600cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
    },
    honey: (builder) => {
        builder
            .linearGradient({
                angle: '120deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#fff6d030', position: '46%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#ca6e00',
                layers: [
                    { position: '24% 22%', from: '#ffe28ca1', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '24% 22%', from: '#ffe28c75', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '35% 35%', from: '#ffb100a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '35% 35%', from: '#ffb10075', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '92% 92%', from: '#904700ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '92% 92%', from: '#904700cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
    },
    espresso: (builder) => {
        builder
            .meshGradient({
                background: '#140a05',
                layers: [
                    { position: '28% 22%', from: '#d08a467e', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '28% 22%', from: '#d08a4657', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '35% 30%', from: '#7f4218a1', to: 'transparent', colorToPosition: '46.8%' },
                    { position: '35% 30%', from: '#7f421875', to: 'transparent', colorToPosition: '80.6%' },
                    { position: '85% 90%', from: '#2c1509ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 90%', from: '#2c1509cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1.1 })
            .vignette({ intensity: 0.5, spread: 0.45 })
    },
    cappuccino: (builder) => {
        builder
            .meshGradient({
                background: '#ba885a',
                layers: [
                    { position: '22% 22%', from: '#fcf2e4cf', to: 'transparent', colorToPosition: '36%' },
                    { position: '22% 22%', from: '#fcf2e4a4', to: 'transparent', colorToPosition: '62%' },
                    { position: '60% 40%', from: '#ebd1b1a1', to: 'transparent', colorToPosition: '36%' },
                    { position: '60% 40%', from: '#ebd1b175', to: 'transparent', colorToPosition: '62%' },
                    { position: '95% 95%', from: '#7f4c25a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '95% 95%', from: '#7f4c2575', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.9 })
    },
    matcha: (builder) => {
        builder
            .meshGradient({
                background: '#7ba54e',
                layers: [
                    { position: '25% 22%', from: '#e7f3c2a1', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '25% 22%', from: '#e7f3c275', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '40% 40%', from: '#b6da76a1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '40% 40%', from: '#b6da7675', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '90% 90%', from: '#497c2fec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 90%', from: '#497c2fcb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.12, scale: 0.8 })
    },
    vanilla: (builder) => {
        builder
            .meshGradient({
                background: '#faecc8',
                layers: [
                    { position: '30% 28%', from: '#fffaeeec', to: 'transparent', colorToPosition: '36%' },
                    { position: '30% 28%', from: '#fffaeecb', to: 'transparent', colorToPosition: '62%' },
                    { position: '85% 82%', from: '#f2d89d7e', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 82%', from: '#f2d89d57', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '75% 25%', from: '#fef3d9ec', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '75% 25%', from: '#fef3d9cb', to: 'transparent', colorToPosition: '49.6%' },
                ],
            })
            .grain({ intensity: 0.7 })
    },
    tiramisu: (builder) => {
        builder
            .linearGradient({
                angle: '180deg',
                colors: [
                    { color: '#3d2417', position: '0%' },
                    { color: '#5a3826', position: '10%' },
                    { color: '#efe0c6', position: '20%' },
                    { color: '#f5e9d4', position: '42%' },
                    { color: '#8a5a3a', position: '52%' },
                    { color: '#6b4128', position: '64%' },
                    { color: '#ead8bb', position: '76%' },
                    { color: '#f2e4cc', position: '100%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.1, scale: 0.7 })
    },
    'strawberry-milk': (builder) => {
        builder.meshGradient({
            background: '#ffd4de',
            layers: [
                { position: '25% 25%', from: '#fff1f5b6', to: 'transparent', colorToPosition: '36%' },
                { position: '25% 25%', from: '#fff1f588', to: 'transparent', colorToPosition: '62%' },
                { position: '85% 80%', from: '#ff99b3a1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '85% 80%', from: '#ff99b375', to: 'transparent', colorToPosition: '68.2%' },
                { position: '70% 20%', from: '#ffbfd0ec', to: 'transparent', colorToPosition: '28.8%' },
                { position: '70% 20%', from: '#ffbfd0cb', to: 'transparent', colorToPosition: '49.6%' },
            ],
        })
    },
    raspberry: (builder) => {
        builder
            .meshGradient({
                background: '#750033',
                layers: [
                    { position: '22% 20%', from: '#ff6ea77e', to: 'transparent', colorToPosition: '30.2%' },
                    { position: '22% 20%', from: '#ff6ea757', to: 'transparent', colorToPosition: '52.1%' },
                    { position: '35% 35%', from: '#e20a69a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '35% 35%', from: '#e20a6975', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '90% 92%', from: '#3e001aec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 92%', from: '#3e001acb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.8 })
    },
    blueberry: (builder) => {
        builder
            .meshGradient({
                background: '#17194e',
                layers: [
                    { position: '22% 20%', from: '#8a7bec7e', to: 'transparent', colorToPosition: '30.2%' },
                    { position: '22% 20%', from: '#8a7bec57', to: 'transparent', colorToPosition: '52.1%' },
                    { position: '35% 35%', from: '#484dc6a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '35% 35%', from: '#484dc675', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '85% 25%', from: '#326cdf60', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '85% 25%', from: '#326cdf40', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '90% 95%', from: '#0b0b29ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#0b0b29cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.8 })
    },
    blackberry: (builder) => {
        builder
            .meshGradient({
                background: '#180621',
                layers: [
                    { position: '25% 22%', from: '#a4308f60', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '25% 22%', from: '#a4308f40', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '35% 35%', from: '#5f1275a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '35% 35%', from: '#5f127575', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '82% 30%', from: '#3c0f776f', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '82% 30%', from: '#3c0f774b', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .grain({ intensity: 1 })
            .vignette({ intensity: 0.5, spread: 0.4 })
    },
    cherry: (builder) => {
        builder
            .linearGradient({
                angle: '120deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff1c', position: '46%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#4f0009',
                layers: [
                    { position: '24% 20%', from: '#ff5c7b7e', to: 'transparent', colorToPosition: '27.4%' },
                    { position: '24% 20%', from: '#ff5c7b57', to: 'transparent', colorToPosition: '47.1%' },
                    { position: '35% 35%', from: '#cd0002a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '35% 35%', from: '#cd000275', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '90% 92%', from: '#270005ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 92%', from: '#270005cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
    },
    'red-wine': (builder) => {
        builder
            .linearGradient({
                angle: '120deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff0f', position: '47%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#24020d',
                layers: [
                    { position: '28% 25%', from: '#ba0d4560', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '28% 25%', from: '#ba0d4540', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '38% 38%', from: '#810027a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '38% 38%', from: '#81002775', to: 'transparent', colorToPosition: '76.9%' },
                ],
            })
            .vignette({ color: '#0a0104', intensity: 0.6, spread: 0.45 })
    },
    whisky: (builder) => {
        builder
            .linearGradient({
                angle: '100deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#fff3d61c', position: '27%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#3d1b01',
                layers: [
                    { position: '30% 28%', from: '#f9b33f6f', to: 'transparent', colorToPosition: '25.2%' },
                    { position: '30% 28%', from: '#f9b33f4b', to: 'transparent', colorToPosition: '43.4%' },
                    { position: '38% 38%', from: '#d17500a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '38% 38%', from: '#d1750075', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '90% 95%', from: '#210d01ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#210d01cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.8 })
    },
    mango: (builder) => {
        builder.meshGradient({
            background: '#ff9c00',
            layers: [
                { position: '20% 20%', from: '#ffdf45b6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '20% 20%', from: '#ffdf4588', to: 'transparent', colorToPosition: '68.2%' },
                { position: '88% 85%', from: '#ff5b00a1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '88% 85%', from: '#ff5b0075', to: 'transparent', colorToPosition: '68.2%' },
                { position: '95% 20%', from: '#ff312560', to: 'transparent', colorToPosition: '28.8%' },
                { position: '95% 20%', from: '#ff312540', to: 'transparent', colorToPosition: '49.6%' },
            ],
        })
    },
    peach: (builder) => {
        builder
            .meshGradient({
                background: '#ffc099',
                layers: [
                    { position: '22% 22%', from: '#ffe7d6b6', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '22% 22%', from: '#ffe7d688', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '88% 85%', from: '#ff8763a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '88% 85%', from: '#ff876375', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '80% 15%', from: '#ffd89ea1', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '80% 15%', from: '#ffd89e75', to: 'transparent', colorToPosition: '49.6%' },
                ],
            })
            .grain({ intensity: 0.5 })
    },
    tangerine: (builder) => {
        builder.meshGradient({
            background: '#ff7300',
            layers: [
                { position: '22% 20%', from: '#ffc254a1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '22% 20%', from: '#ffc25475', to: 'transparent', colorToPosition: '68.2%' },
                { position: '90% 88%', from: '#ff3300a1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '90% 88%', from: '#ff330075', to: 'transparent', colorToPosition: '68.2%' },
                { position: '60% 40%', from: '#ffdf977e', to: 'transparent', colorToPosition: '25.2%' },
                { position: '60% 40%', from: '#ffdf9757', to: 'transparent', colorToPosition: '43.4%' },
            ],
        })
    },
    lemonade: (builder) => {
        builder.meshGradient({
            background: '#fff29b',
            layers: [
                { position: '25% 25%', from: '#fffbdcec', to: 'transparent', colorToPosition: '36%' },
                { position: '25% 25%', from: '#fffbdccb', to: 'transparent', colorToPosition: '62%' },
                { position: '85% 80%', from: '#ffd705a1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '85% 80%', from: '#ffd70575', to: 'transparent', colorToPosition: '68.2%' },
                { position: '85% 15%', from: '#d6fb8e7e', to: 'transparent', colorToPosition: '32.4%' },
                { position: '85% 15%', from: '#d6fb8e57', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
    watermelon: (builder) => {
        builder.meshGradient({
            background: '#ff3567',
            layers: [
                { position: '20% 20%', from: '#ffabbda1', to: 'transparent', colorToPosition: '36%' },
                { position: '20% 20%', from: '#ffabbd75', to: 'transparent', colorToPosition: '62%' },
                { position: '75% 65%', from: '#dd0046a1', to: 'transparent', colorToPosition: '36%' },
                { position: '75% 65%', from: '#dd004675', to: 'transparent', colorToPosition: '62%' },
                { position: '100% 100%', from: '#92e3848f', to: 'transparent', colorToPosition: '21.6%' },
                { position: '100% 100%', from: '#92e38465', to: 'transparent', colorToPosition: '37.2%' },
            ],
        })
    },
    pistachio: (builder) => {
        builder
            .meshGradient({
                background: '#c0d791',
                layers: [
                    { position: '25% 25%', from: '#eef6d2a1', to: 'transparent', colorToPosition: '36%' },
                    { position: '25% 25%', from: '#eef6d275', to: 'transparent', colorToPosition: '62%' },
                    { position: '85% 85%', from: '#8cb25ea1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 85%', from: '#8cb25e75', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '80% 20%', from: '#dfc8947e', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '80% 20%', from: '#dfc89457', to: 'transparent', colorToPosition: '49.6%' },
                ],
            })
            .grain({ intensity: 0.6 })
    },
    'cotton-candy': (builder) => {
        builder.meshGradient({
            background: '#ffd6f2',
            layers: [
                { position: '15% 25%', from: '#b8e1ffb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '15% 25%', from: '#b8e1ff88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '85% 70%', from: '#ffb0ecb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '85% 70%', from: '#ffb0ec88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '55% 10%', from: '#e9d2ffa1', to: 'transparent', colorToPosition: '32.4%' },
                { position: '55% 10%', from: '#e9d2ff75', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
}
