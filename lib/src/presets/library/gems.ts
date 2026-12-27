import { PresetConfig } from '../../models/index.ts'

export const gemPresets: Record<string, PresetConfig> = {
    emerald: (builder) => {
        builder
            .linearGradient({
                angle: '125deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff19', position: '47%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#002719',
                layers: [
                    { position: '22% 18%', from: '#33f49f7e', to: 'transparent', colorToPosition: '30.2%' },
                    { position: '22% 18%', from: '#33f49f57', to: 'transparent', colorToPosition: '52.1%' },
                    { position: '30% 30%', from: '#00ac5da1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '30% 30%', from: '#00ac5d75', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '80% 40%', from: '#006d41ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 40%', from: '#006d41cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '88% 95%', from: '#00100aec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '88% 95%', from: '#00100acb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .vignette({ color: '#00140b', intensity: 0.6, spread: 0.45 })
    },
    sapphire: (builder) => {
        builder
            .linearGradient({
                angle: '125deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff19', position: '47%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#030940',
                layers: [
                    { position: '24% 20%', from: '#72a7ff7e', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '24% 20%', from: '#72a7ff57', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '32% 32%', from: '#1346eba1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '32% 32%', from: '#1346eb75', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '80% 45%', from: '#0a2297ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 45%', from: '#0a2297cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 95%', from: '#01041dec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#01041dcb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .vignette({ color: '#000418', intensity: 0.6, spread: 0.45 })
    },
    ruby: (builder) => {
        builder
            .linearGradient({
                angle: '125deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff19', position: '47%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#2d0010',
                layers: [
                    { position: '24% 20%', from: '#ff6f9a7e', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '24% 20%', from: '#ff6f9a57', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '32% 32%', from: '#dd0035a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '32% 32%', from: '#dd003575', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '80% 45%', from: '#820021ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 45%', from: '#820021cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 95%', from: '#140006ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#140006cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .vignette({ color: '#120006', intensity: 0.6, spread: 0.45 })
    },
    amethyst: (builder) => {
        builder
            .linearGradient({
                angle: '125deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff19', position: '47%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#1d033d',
                layers: [
                    { position: '24% 20%', from: '#d8a0ff7e', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '24% 20%', from: '#d8a0ff57', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '32% 32%', from: '#8f29f1a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '32% 32%', from: '#8f29f175', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '80% 45%', from: '#4d0396ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 45%', from: '#4d0396cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 95%', from: '#0d021aec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#0d021acb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .vignette({ color: '#0c0318', intensity: 0.6, spread: 0.45 })
    },
    topaz: (builder) => {
        builder
            .linearGradient({
                angle: '125deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff1f', position: '47%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#4e2000',
                layers: [
                    { position: '24% 20%', from: '#ffdf97a1', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '24% 20%', from: '#ffdf9775', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '32% 32%', from: '#fb9500a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '32% 32%', from: '#fb950075', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '80% 45%', from: '#bb5300ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 45%', from: '#bb5300cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 95%', from: '#2c1000ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#2c1000cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
    },
    citrine: (builder) => {
        builder
            .linearGradient({
                angle: '125deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff26', position: '47%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#d08700',
                layers: [
                    { position: '24% 20%', from: '#fff6b9b6', to: 'transparent', colorToPosition: '30.2%' },
                    { position: '24% 20%', from: '#fff6b988', to: 'transparent', colorToPosition: '52.1%' },
                    { position: '32% 32%', from: '#ffd000a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '32% 32%', from: '#ffd00075', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '80% 45%', from: '#f0a000ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 45%', from: '#f0a000cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '92% 95%', from: '#905400ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '92% 95%', from: '#905400cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
    },
    garnet: (builder) => {
        builder
            .meshGradient({
                background: '#210105',
                layers: [
                    { position: '24% 22%', from: '#cc31487e', to: 'transparent', colorToPosition: '30.2%' },
                    { position: '24% 22%', from: '#cc314857', to: 'transparent', colorToPosition: '52.1%' },
                    { position: '34% 34%', from: '#810018a1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '34% 34%', from: '#81001875', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '80% 50%', from: '#4f000dec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 50%', from: '#4f000dcb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.8 })
            .vignette({ color: '#0a0102', intensity: 0.65, spread: 0.5 })
    },
    aquamarine: (builder) => {
        builder
            .linearGradient({
                angle: '125deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff33', position: '47%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#6fd8e1',
                layers: [
                    { position: '24% 20%', from: '#edfffea1', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '24% 20%', from: '#edfffe75', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '35% 35%', from: '#9af2eeb6', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '35% 35%', from: '#9af2ee88', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '82% 55%', from: '#11b3c7ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '82% 55%', from: '#11b3c7cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '95% 100%', from: '#008ca9ec', to: 'transparent', colorToPosition: '36%' },
                    { position: '95% 100%', from: '#008ca9cb', to: 'transparent', colorToPosition: '62%' },
                ],
            })
    },
    turquoise: (builder) => {
        builder
            .meshGradient({
                background: '#00aaa3',
                layers: [
                    { position: '20% 22%', from: '#92f3e5a1', to: 'transparent', colorToPosition: '36%' },
                    { position: '20% 22%', from: '#92f3e575', to: 'transparent', colorToPosition: '62%' },
                    { position: '85% 80%', from: '#008189ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 80%', from: '#008189cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '60% 35%', from: '#06ccbfa1', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '60% 35%', from: '#06ccbf75', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.1, scale: 0.35 })
    },
    jade: (builder) => {
        builder
            .linearGradient({
                angle: '115deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff1c', position: '45%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#449166',
                layers: [
                    { position: '22% 22%', from: '#c2eed0a1', to: 'transparent', colorToPosition: '36%' },
                    { position: '22% 22%', from: '#c2eed075', to: 'transparent', colorToPosition: '62%' },
                    { position: '85% 85%', from: '#226d49ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 85%', from: '#226d49cb', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '65% 30%', from: '#86cea17e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '65% 30%', from: '#86cea157', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .grain({ intensity: 0.7 })
    },
    tanzanite: (builder) => {
        builder
            .meshGradient({
                background: '#170252',
                layers: [
                    { position: '24% 20%', from: '#9c87ff7e', to: 'transparent', colorToPosition: '30.2%' },
                    { position: '24% 20%', from: '#9c87ff57', to: 'transparent', colorToPosition: '52.1%' },
                    { position: '32% 32%', from: '#4d1fdba1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '32% 32%', from: '#4d1fdb75', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '82% 30%', from: '#7f17ce60', to: 'transparent', colorToPosition: '36%' },
                    { position: '82% 30%', from: '#7f17ce40', to: 'transparent', colorToPosition: '62%' },
                    { position: '90% 95%', from: '#070126ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#070126cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .vignette({ color: '#070322', intensity: 0.6, spread: 0.45 })
    },
    opal: (builder) => {
        builder
            .meshGradient({
                background: '#eaf0f2',
                layers: [
                    { position: '15% 25%', from: '#6ce3d38f', to: 'transparent', colorToPosition: '36%' },
                    { position: '15% 25%', from: '#6ce3d365', to: 'transparent', colorToPosition: '62%' },
                    { position: '80% 18%', from: '#fea3db8f', to: 'transparent', colorToPosition: '36%' },
                    { position: '80% 18%', from: '#fea3db65', to: 'transparent', colorToPosition: '62%' },
                    { position: '70% 85%', from: '#95b7ff8f', to: 'transparent', colorToPosition: '36%' },
                    { position: '70% 85%', from: '#95b7ff65', to: 'transparent', colorToPosition: '62%' },
                    { position: '25% 85%', from: '#ffdf788f', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '25% 85%', from: '#ffdf7865', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '50% 50%', from: '#b2f88d8f', to: 'transparent', colorToPosition: '25.2%' },
                    { position: '50% 50%', from: '#b2f88d65', to: 'transparent', colorToPosition: '43.4%' },
                ],
            })
            .grain({ intensity: 0.5 })
    },
    pearl: (builder) => {
        builder
            .linearGradient({
                angle: '120deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff4c', position: '45%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#f2ede6',
                layers: [
                    { position: '30% 28%', from: '#ffffffec', to: 'transparent', colorToPosition: '36%' },
                    { position: '30% 28%', from: '#ffffffcb', to: 'transparent', colorToPosition: '62%' },
                    { position: '85% 20%', from: '#f6d8e38f', to: 'transparent', colorToPosition: '36%' },
                    { position: '85% 20%', from: '#f6d8e365', to: 'transparent', colorToPosition: '62%' },
                    { position: '80% 90%', from: '#d7e4f48f', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 90%', from: '#d7e4f465', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '10% 90%', from: '#eedcc28f', to: 'transparent', colorToPosition: '36%' },
                    { position: '10% 90%', from: '#eedcc265', to: 'transparent', colorToPosition: '62%' },
                ],
            })
    },
    moonstone: (builder) => {
        builder.meshGradient({
            background: '#c3cedd',
            layers: [
                { position: '30% 30%', from: '#f1f6ffb6', to: 'transparent', colorToPosition: '36%' },
                { position: '30% 30%', from: '#f1f6ff88', to: 'transparent', colorToPosition: '62%' },
                { position: '75% 35%', from: '#8ab0ef7e', to: 'transparent', colorToPosition: '32.4%' },
                { position: '75% 35%', from: '#8ab0ef57', to: 'transparent', colorToPosition: '55.8%' },
                { position: '45% 70%', from: '#ffffff7e', to: 'transparent', colorToPosition: '28.8%' },
                { position: '45% 70%', from: '#ffffff57', to: 'transparent', colorToPosition: '49.6%' },
                { position: '95% 95%', from: '#a6b4c7ec', to: 'transparent', colorToPosition: '36%' },
                { position: '95% 95%', from: '#a6b4c7cb', to: 'transparent', colorToPosition: '62%' },
            ],
        })
    },
    'rose-quartz': (builder) => {
        builder
            .linearGradient({
                angle: '120deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff2b', position: '48%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#f3c4ce',
                layers: [
                    { position: '28% 26%', from: '#ffedf1b6', to: 'transparent', colorToPosition: '36%' },
                    { position: '28% 26%', from: '#ffedf188', to: 'transparent', colorToPosition: '62%' },
                    { position: '82% 78%', from: '#ea96ac7e', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '82% 78%', from: '#ea96ac57', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '70% 25%', from: '#fff8f8a1', to: 'transparent', colorToPosition: '25.2%' },
                    { position: '70% 25%', from: '#fff8f875', to: 'transparent', colorToPosition: '43.4%' },
                ],
            })
    },
    onyx: (builder) => {
        builder
            .linearGradient({
                angle: '125deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '18%' },
                    { color: '#ffffff0f', position: '46%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#08080a',
                layers: [
                    { position: '25% 20%', from: '#2c2c347e', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '25% 20%', from: '#2c2c3457', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '80% 80%', from: '#16161aec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 80%', from: '#16161acb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1 })
    },
}
