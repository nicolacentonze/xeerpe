import { PresetConfig } from '../../models/index.ts'

export const spacePresets: Record<string, PresetConfig> = {
    galaxy: (builder) => {
        builder
            .meshGradient({
                background: '#050311',
                layers: [
                    { position: '70% 40%', from: '#cb2d9f60', to: 'transparent', colorToPosition: '25.2%' },
                    { position: '70% 40%', from: '#cb2d9f40', to: 'transparent', colorToPosition: '43.4%' },
                    { position: '30% 35%', from: '#5e1baba1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '30% 35%', from: '#5e1bab75', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '85% 85%', from: '#1a3695a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 85%', from: '#1a369575', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .stars({ count: 36, seed: 3, strokeWidth: '1.9px', opacity: 1 })
            .grain({ intensity: 0.8 })
    },
    nebula: (builder) => {
        builder
            .meshGradient({
                background: '#0b031a',
                layers: [
                    { position: '45% 50%', from: '#ffaf1545', to: 'transparent', colorToPosition: '14.4%' },
                    { position: '45% 50%', from: '#ffaf152d', to: 'transparent', colorToPosition: '24.8%' },
                    { position: '35% 40%', from: '#eb2d8b7e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '35% 40%', from: '#eb2d8b57', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '70% 35%', from: '#6e11e37e', to: 'transparent', colorToPosition: '36%' },
                    { position: '70% 35%', from: '#6e11e357', to: 'transparent', colorToPosition: '62%' },
                    { position: '60% 85%', from: '#00b7d86f', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '60% 85%', from: '#00b7d84b', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .stars({ color: '#ffffffcc', count: 24, seed: 19, strokeWidth: '1.9px' })
            .grain({ intensity: 1 })
    },
    cosmos: (builder) => {
        builder
            .meshGradient({
                background: '#02010c',
                layers: [
                    { position: '80% 20%', from: '#4d00986f', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 20%', from: '#4d00984b', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '20% 70%', from: '#191b8aa1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '20% 70%', from: '#191b8a75', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '60% 100%', from: '#00859339', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '60% 100%', from: '#00859324', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .stars({ count: 44, seed: 27, strokeWidth: '1.9px', opacity: 1 })
    },
    'milky-way': (builder) => {
        builder
            .linearGradient({
                angle: '135deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '30%' },
                    { color: '#d8c9ff22', position: '45%' },
                    { color: '#fff1d633', position: '50%' },
                    { color: '#c9e6ff22', position: '55%' },
                    { color: '#ffffff00', position: '70%' },
                ],
            })
            .meshGradient({
                background: '#03040d',
                layers: [
                    { position: '35% 40%', from: '#6c49bc45', to: 'transparent', colorToPosition: '21.6%' },
                    { position: '35% 40%', from: '#6c49bc2d', to: 'transparent', colorToPosition: '37.2%' },
                    { position: '55% 55%', from: '#f8c28139', to: 'transparent', colorToPosition: '18%' },
                    { position: '55% 55%', from: '#f8c28124', to: 'transparent', colorToPosition: '31%' },
                ],
            })
            .stars({ count: 60, seed: 51, strokeWidth: '1.6px', opacity: 1 })
    },
    stardust: (builder) => {
        builder
            .meshGradient({
                background: '#130921',
                layers: [
                    { position: '70% 30%', from: '#7e459045', to: 'transparent', colorToPosition: '36%' },
                    { position: '70% 30%', from: '#7e45902d', to: 'transparent', colorToPosition: '62%' },
                    { position: '25% 70%', from: '#3e2762a1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '25% 70%', from: '#3e276275', to: 'transparent', colorToPosition: '74.4%' },
                ],
            })
            .stars({ color: '#ffe8b0', count: 50, seed: 77, strokeWidth: '1.7px', opacity: 1 })
    },
    supernova: (builder) => {
        builder
            .meshGradient({
                background: '#0b0205',
                layers: [
                    { position: '50% 50%', from: '#fff6dd', to: 'transparent', colorToPosition: '10%' },
                    { position: '50% 50%', from: '#ffc553a1', to: 'transparent', colorToPosition: '17.3%' },
                    { position: '50% 50%', from: '#ffc55375', to: 'transparent', colorToPosition: '29.8%' },
                    { position: '50% 50%', from: '#ff31668f', to: 'transparent', colorToPosition: '30.2%' },
                    { position: '50% 50%', from: '#ff316665', to: 'transparent', colorToPosition: '52.1%' },
                    { position: '50% 50%', from: '#6f00a66f', to: 'transparent', colorToPosition: '46.8%' },
                    { position: '50% 50%', from: '#6f00a64b', to: 'transparent', colorToPosition: '80.6%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    'black-hole': (builder) => {
        builder
            .meshGradient({
                background: '#000000',
                layers: [
                    {
                        position: '50% 50%',
                        from: '#000000',
                        to: 'transparent',
                        colorFromPosition: '92%',
                        colorToPosition: '100%',
                        size: '10% 17%',
                    },
                    {
                        position: '50% 50%',
                        from: '#fff1d0',
                        to: 'transparent',
                        colorFromPosition: '80%',
                        colorToPosition: '100%',
                        size: '11.5% 20%',
                    },
                    {
                        position: '50% 50%',
                        size: '30% 6%',
                        from: '#fff1caec',
                        to: 'transparent',
                        colorFromPosition: '30%',
                        colorToPosition: '80.4%',
                    },
                    {
                        position: '50% 50%',
                        size: '30% 6%',
                        from: '#fff1cacb',
                        to: 'transparent',
                        colorFromPosition: '30%',
                        colorToPosition: '116.8%',
                    },
                    { position: '50% 50%', size: '48% 15%', from: '#ff9800a1', to: 'transparent', colorToPosition: '72%' },
                    { position: '50% 50%', size: '48% 15%', from: '#ff980075', to: 'transparent', colorToPosition: '124%' },
                    { position: '50% 50%', from: '#ff310039', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '50% 50%', from: '#ff310024', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    eclipse: (builder) => {
        builder
            .meshGradient({
                background: '#020203',
                layers: [
                    {
                        position: '50% 50%',
                        from: '#020203',
                        to: 'transparent',
                        colorFromPosition: '97%',
                        colorToPosition: '100%',
                        size: '11.5% 20%',
                    },
                    {
                        position: '50% 50%',
                        from: '#fffaf0',
                        to: 'transparent',
                        colorFromPosition: '88%',
                        colorToPosition: '100%',
                        size: '12.6% 21.8%',
                    },
                    {
                        position: '50% 50%',
                        from: '#ffe9bfcc',
                        to: 'transparent',
                        colorFromPosition: '45%',
                        colorToPosition: '100%',
                        size: '19% 33%',
                    },
                    { position: '50% 50%', from: '#ffc25421', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '50% 50%', from: '#ffc25415', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .stars({ color: '#ffffff99', count: 14, seed: 61, strokeWidth: '1.3px' })
    },
    'event-horizon': (builder) => {
        builder
            .meshGradient({
                background: '#05010b',
                layers: [
                    { position: '50% 125%', from: '#ffd895ec', to: 'transparent', colorToPosition: '20.2%' },
                    { position: '50% 125%', from: '#ffd895cb', to: 'transparent', colorToPosition: '34.7%' },
                    { position: '50% 125%', from: '#ff4b1ba1', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '50% 125%', from: '#ff4b1b75', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '50% 125%', from: '#7f00ab7e', to: 'transparent', colorToPosition: '46.8%' },
                    { position: '50% 125%', from: '#7f00ab57', to: 'transparent', colorToPosition: '80.6%' },
                ],
            })
            .stars({ color: '#ffffffaa', count: 20, seed: 5, strokeWidth: '1.5px' })
    },
    quasar: (builder) => {
        builder
            .meshGradient({
                background: '#03010c',
                layers: [
                    { position: '50% 50%', from: '#e8f8ff', to: 'transparent', colorToPosition: '8%' },
                    { position: '50% 50%', from: '#4676ffa1', to: 'transparent', colorToPosition: '21.6%' },
                    { position: '50% 50%', from: '#4676ff75', to: 'transparent', colorToPosition: '37.2%' },
                    { position: '50% 50%', from: '#a117ff7e', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '50% 50%', from: '#a117ff57', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '50% 50%', size: '6% 70%', from: '#4676ff45', to: 'transparent', colorToPosition: '72%' },
                    { position: '50% 50%', size: '6% 70%', from: '#4676ff2d', to: 'transparent', colorToPosition: '124%' },
                ],
            })
            .grain({ intensity: 0.8 })
    },
    mars: (builder) => {
        builder
            .meshGradient({
                background: '#210501',
                layers: [
                    { position: '28% 28%', from: '#f89c5b7e', to: 'transparent', colorToPosition: '21.6%' },
                    { position: '28% 28%', from: '#f89c5b57', to: 'transparent', colorToPosition: '37.2%' },
                    { position: '35% 38%', from: '#cb3500a1', to: 'transparent', colorToPosition: '41.8%' },
                    { position: '35% 38%', from: '#cb350075', to: 'transparent', colorToPosition: '71.9%' },
                    { position: '80% 85%', from: '#5f1200ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 85%', from: '#5f1200cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1.2 })
    },
    jupiter: (builder) => {
        builder
            .meshGradient({
                background: 'transparent',
                layers: [
                    { position: '66% 62%', size: '12% 7%', from: '#be3a16a1', to: 'transparent', colorToPosition: '72%' },
                    { position: '66% 62%', size: '12% 7%', from: '#be3a1675', to: 'transparent', colorToPosition: '124%' },
                ],
            })
            .linearGradient({
                angle: '172deg',
                colors: [
                    { color: '#d9b38c', position: '0%' },
                    { color: '#c48a5a', position: '14%' },
                    { color: '#f0dcc0', position: '27%' },
                    { color: '#b8774a', position: '41%' },
                    { color: '#e8c9a0', position: '54%' },
                    { color: '#9a5a35', position: '67%' },
                    { color: '#efd8b8', position: '81%' },
                    { color: '#c49270', position: '100%' },
                ],
            })
            .grain({ intensity: 0.8 })
    },
    saturn: (builder) => {
        builder
            .meshGradient({
                background: 'transparent',
                layers: [
                    { position: '25% 20%', from: '#ffffff45', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '25% 20%', from: '#ffffff2d', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .linearGradient({
                angle: '168deg',
                colors: [
                    { color: '#f3e2bd', position: '0%' },
                    { color: '#e2c28c', position: '22%' },
                    { color: '#f6e8c8', position: '40%' },
                    { color: '#d8b47c', position: '60%' },
                    { color: '#efd9ad', position: '80%' },
                    { color: '#c9a46c', position: '100%' },
                ],
            })
            .grain({ intensity: 0.6 })
    },
    neptune: (builder) => {
        builder.meshGradient({
            background: '#061e8f',
            layers: [
                { position: '25% 20%', from: '#97d5ff7e', to: 'transparent', colorToPosition: '27.4%' },
                { position: '25% 20%', from: '#97d5ff57', to: 'transparent', colorToPosition: '47.1%' },
                { position: '35% 35%', from: '#307defa1', to: 'transparent', colorToPosition: '43.2%' },
                { position: '35% 35%', from: '#307def75', to: 'transparent', colorToPosition: '74.4%' },
                { position: '90% 95%', from: '#020a52ec', to: 'transparent', colorToPosition: '39.6%' },
                { position: '90% 95%', from: '#020a52cb', to: 'transparent', colorToPosition: '68.2%' },
            ],
        })
    },
    venus: (builder) => {
        builder
            .meshGradient({
                background: '#f5b645',
                layers: [
                    { position: '28% 25%', from: '#fff3cbec', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '28% 25%', from: '#fff3cbcb', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '40% 40%', from: '#ffdf97a1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '40% 40%', from: '#ffdf9775', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '92% 95%', from: '#d17516a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '92% 95%', from: '#d1751675', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.6 })
    },
    moonlight: (builder) => {
        builder
            .meshGradient({
                background: '#090f21',
                layers: [
                    { position: '78% 22%', from: '#f4f7ff', to: 'transparent', colorToPosition: '6%' },
                    { position: '78% 22%', from: '#c7d6ff45', to: 'transparent', colorToPosition: '21.6%' },
                    { position: '78% 22%', from: '#c7d6ff2d', to: 'transparent', colorToPosition: '37.2%' },
                    { position: '60% 40%', from: '#273971a1', to: 'transparent', colorToPosition: '46.8%' },
                    { position: '60% 40%', from: '#27397175', to: 'transparent', colorToPosition: '80.6%' },
                ],
            })
            .stars({ color: '#ffffffbb', count: 18, seed: 23, strokeWidth: '1.4px' })
    },
    'northern-lights': (builder) => {
        const meshLayers = [
            { position: '15% 15%', from: '#1ba168ec', to: 'transparent', colorFromPosition: '0px', colorToPosition: '39.6%' },
            { position: '15% 15%', from: '#1ba168cb', to: 'transparent', colorFromPosition: '0px', colorToPosition: '68.2%' },
            { position: '40% 8%', from: '#a5e3a9ec', to: 'transparent', colorFromPosition: '0px', colorToPosition: '39.6%' },
            { position: '40% 8%', from: '#a5e3a9cb', to: 'transparent', colorFromPosition: '0px', colorToPosition: '68.2%' },
            { position: '68% 18%', from: '#54a0a2ec', to: 'transparent', colorFromPosition: '0px', colorToPosition: '36%' },
            { position: '68% 18%', from: '#54a0a2cb', to: 'transparent', colorFromPosition: '0px', colorToPosition: '62%' },
            { position: '85% 30%', from: '#1ba168ec', to: 'transparent', colorFromPosition: '0px', colorToPosition: '36%' },
            { position: '85% 30%', from: '#1ba168cb', to: 'transparent', colorFromPosition: '0px', colorToPosition: '62%' },
            { position: '45% 50%', from: '#9d5fd7ec', to: 'transparent', colorFromPosition: '0px', colorToPosition: '32.4%' },
            { position: '45% 50%', from: '#9d5fd7cb', to: 'transparent', colorFromPosition: '0px', colorToPosition: '55.8%' },
            { position: '20% 65%', from: '#9d7ad1ec', to: 'transparent', colorFromPosition: '0px', colorToPosition: '28.8%' },
            { position: '20% 65%', from: '#9d7ad1cb', to: 'transparent', colorFromPosition: '0px', colorToPosition: '49.6%' },
        ]

        builder.meshGradient({ background: '#040916', layers: meshLayers }).aurora({ duration: '5s' })
    },
    'planet-rise': (builder) => {
        builder
            .meshGradient({
                background: '#03040a',
                layers: [
                    { position: '-8% 88%', size: '52% 70%', from: '#03040a', to: 'transparent', colorFromPosition: '25%' },
                    { position: '108% 88%', size: '52% 70%', from: '#03040a', to: 'transparent', colorFromPosition: '25%' },
                    { position: '50% 138%', size: '92% 80%', from: '#04050d', to: 'transparent', colorFromPosition: '98.6%' },
                    { position: '50% 138%', size: '92.6% 81%', from: '#f2f8ff', to: 'transparent', colorFromPosition: '98.4%' },
                    { position: '50% 58%', size: '34% 20%', from: '#a9cbffaa', to: 'transparent' },
                    { position: '50% 138%', size: '102% 94%', from: '#4c86ffbb', to: 'transparent', colorFromPosition: '82%' },
                    { position: '50% 138%', size: '122% 122%', from: '#2b43c988', to: 'transparent', colorFromPosition: '60%' },
                ],
            })
            .grain({ intensity: 0.6 })
    },
    'planet-scan': (builder) => {
        builder
            .meshGradient({
                background: '#05030a',
                layers: [
                    { position: '50% 138%', size: '92% 80%', from: '#05030a', to: 'transparent', colorFromPosition: '98.6%' },
                    { position: '50% 138%', size: '92.6% 81%', from: '#fff2ea', to: 'transparent', colorFromPosition: '98.4%' },
                    { position: '50% 58%', size: '34% 22%', from: '#ffc2a3cc', to: 'transparent' },
                    { position: '50% 138%', size: '102% 96%', from: '#ff4f6bcc', to: 'transparent', colorFromPosition: '80%' },
                    { position: '50% 138%', size: '124% 126%', from: '#7a1fa0aa', to: 'transparent', colorFromPosition: '58%' },
                ],
            })
            .lines({ color: '#05030a', angle: '0deg', strokeWidth: '2px', spacing: '5px', opacity: 0.85 })
    },
    'planet-ripples': (builder) => {
        builder
            .meshGradient({
                background: '#02080a',
                layers: [
                    { position: '50% 138%', size: '92% 80%', from: '#02080a', to: 'transparent', colorFromPosition: '98.6%' },
                    { position: '50% 138%', size: '92.6% 81%', from: '#f0fffb', to: 'transparent', colorFromPosition: '98.4%' },
                    { position: '50% 58%', size: '36% 24%', from: '#a6fff0cc', to: 'transparent' },
                    { position: '50% 138%', size: '104% 98%', from: '#12c9b4cc', to: 'transparent', colorFromPosition: '80%' },
                    { position: '50% 138%', size: '126% 130%', from: '#0f5fa8aa', to: 'transparent', colorFromPosition: '56%' },
                ],
            })
            .waves({ color: '#02080a', size: '240px', amplitude: '10px', spacing: '9px', strokeWidth: '4.5px', opacity: 0.85 })
    },
    'planet-strings': (builder) => {
        builder
            .meshGradient({
                background: '#05040d',
                layers: [
                    { position: '50% 138%', size: '92% 80%', from: '#05040d', to: 'transparent', colorFromPosition: '98.6%' },
                    { position: '50% 138%', size: '92.6% 81%', from: '#f8f0ff', to: 'transparent', colorFromPosition: '98.4%' },
                    { position: '50% 58%', size: '36% 26%', from: '#d9b8ffcc', to: 'transparent' },
                    { position: '50% 138%', size: '106% 102%', from: '#8a3dffcc', to: 'transparent', colorFromPosition: '78%' },
                    { position: '50% 138%', size: '130% 136%', from: '#2b2fc9aa', to: 'transparent', colorFromPosition: '54%' },
                ],
            })
            .lines({ color: '#05040d', angle: '90deg', strokeWidth: '4px', spacing: '7px', opacity: 0.85 })
    },
    'moon-tide': (builder) => {
        builder
            .meshGradient({
                background: '#030712',
                layers: [
                    {
                        shape: 'circle',
                        size: 'closest-side',
                        position: '50% 50%',
                        from: '#f5f8ff',
                        to: 'transparent',
                        colorFromPosition: '52%',
                        colorToPosition: '54%',
                    },
                    { position: '50% 50%', size: '50% 75%', from: '#5f86d6aa', to: 'transparent' },
                    { position: '50% 60%', size: '100% 90%', from: '#12275c', to: 'transparent' },
                ],
            })
            .waves({ color: '#030712', size: '220px', amplitude: '11px', spacing: '16px', strokeWidth: '8px', opacity: 0.9 })
    },
    'aurora-veil': (builder) => {
        builder
            .meshGradient({
                background: '#030a12',
                layers: [
                    { position: '50% 115%', size: '110% 65%', from: '#030a12', to: 'transparent', colorFromPosition: '30%' },
                    { position: '50% -10%', size: '110% 40%', from: '#030a12', to: 'transparent', colorFromPosition: '15%' },
                    { position: '28% 50%', size: '38% 75%', from: '#3dffb0', to: 'transparent' },
                    { position: '60% 40%', size: '40% 80%', from: '#23b8d6', to: 'transparent' },
                    { position: '88% 45%', size: '35% 75%', from: '#8a4dff', to: 'transparent' },
                ],
            })
            .waves({
                color: '#030a12',
                angle: '90deg',
                size: '420px',
                amplitude: '32px',
                spacing: '11px',
                strokeWidth: '7px',
                opacity: 0.9,
            })
    },
}
