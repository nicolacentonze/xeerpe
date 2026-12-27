import { PresetConfig } from '../../models/index.ts'

export const neonPresets: Record<string, PresetConfig> = {
    cyberpunk: (builder) => {
        builder
            .meshGradient({
                background: '#0b0017',
                layers: [
                    { position: '5% 10%', from: '#ff007da1', to: 'transparent', colorToPosition: '41.8%' },
                    { position: '5% 10%', from: '#ff007d75', to: 'transparent', colorToPosition: '71.9%' },
                    { position: '95% 90%', from: '#00f4ffa1', to: 'transparent', colorToPosition: '41.8%' },
                    { position: '95% 90%', from: '#00f4ff75', to: 'transparent', colorToPosition: '71.9%' },
                    { position: '90% 5%', from: '#8000ff6f', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '90% 5%', from: '#8000ff4b', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .grid({ color: '#00f0ff', size: '32px', opacity: 0.08 })
            .grain({ intensity: 1 })
    },
    synthwave: (builder) => {
        builder
            .meshGradient({
                background: 'transparent',
                layers: [
                    { position: '50% 82%', from: '#ffd150a1', to: 'transparent', colorToPosition: '15.8%' },
                    { position: '50% 82%', from: '#ffd15075', to: 'transparent', colorToPosition: '27.3%' },
                ],
            })
            .linearGradient({
                angle: '180deg',
                colors: [
                    { color: '#0d0221', position: '0%' },
                    { color: '#261447', position: '38%' },
                    { color: '#6b1d6e', position: '62%' },
                    { color: '#ff3864', position: '84%' },
                    { color: '#ff9e3d', position: '100%' },
                ],
            })
            .grid({ color: '#ff3cac', size: '28px', opacity: 0.12 })
    },
    outrun: (builder) => {
        builder
            .meshGradient({
                background: 'transparent',
                layers: [
                    { position: '50% 100%', from: '#ffe000a1', to: 'transparent', colorToPosition: '21.6%' },
                    { position: '50% 100%', from: '#ffe00075', to: 'transparent', colorToPosition: '37.2%' },
                ],
            })
            .linearGradient({
                angle: '180deg',
                colors: [
                    { color: '#0b0033', position: '0%' },
                    { color: '#370075', position: '44%' },
                    { color: '#cc00a3', position: '72%' },
                    { color: '#ff6b2b', position: '100%' },
                ],
            })
            .grain({ intensity: 0.8 })
    },
    retrowave: (builder) => {
        builder
            .meshGradient({
                background: 'transparent',
                layers: [
                    { position: '50% 100%', from: '#ffffff21', to: 'transparent', colorToPosition: '25.2%' },
                    { position: '50% 100%', from: '#ffffff15', to: 'transparent', colorToPosition: '43.4%' },
                ],
            })
            .linearGradient({
                angle: '180deg',
                colors: [
                    { color: '#1a0533', position: '0%' },
                    { color: '#5a189a', position: '46%' },
                    { color: '#ff4d8d', position: '80%' },
                    { color: '#ffd166', position: '100%' },
                ],
            })
    },
    vaporwave: (builder) => {
        builder.meshGradient({
            background: '#2e1754',
            layers: [
                { position: '12% 20%', from: '#ff62d3a1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '12% 20%', from: '#ff62d375', to: 'transparent', colorToPosition: '68.2%' },
                { position: '90% 30%', from: '#00cfffa1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '90% 30%', from: '#00cfff75', to: 'transparent', colorToPosition: '68.2%' },
                { position: '60% 100%', from: '#bf59ffa1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '60% 100%', from: '#bf59ff75', to: 'transparent', colorToPosition: '68.2%' },
                { position: '50% 50%', from: '#fffc8339', to: 'transparent', colorToPosition: '21.6%' },
                { position: '50% 50%', from: '#fffc8324', to: 'transparent', colorToPosition: '37.2%' },
            ],
        })
    },
    'neon-tokyo': (builder) => {
        builder
            .meshGradient({
                background: '#080216',
                layers: [
                    { position: '50% 100%', from: '#ffb40060', to: 'transparent', colorToPosition: '25.2%' },
                    { position: '50% 100%', from: '#ffb40040', to: 'transparent', colorToPosition: '43.4%' },
                    { position: '15% 30%', from: '#ff0086a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '15% 30%', from: '#ff008675', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '88% 25%', from: '#00d6ffa1', to: 'transparent', colorToPosition: '36%' },
                    { position: '88% 25%', from: '#00d6ff75', to: 'transparent', colorToPosition: '62%' },
                    { position: '70% 90%', from: '#9000f47e', to: 'transparent', colorToPosition: '36%' },
                    { position: '70% 90%', from: '#9000f457', to: 'transparent', colorToPosition: '62%' },
                ],
            })
            .grain({ intensity: 1.2 })
            .vignette({ intensity: 0.5, spread: 0.4 })
    },
    miami: (builder) => {
        builder.meshGradient({
            background: '#1b1046',
            layers: [
                { position: '5% 95%', from: '#ff5fcba1', to: 'transparent', colorToPosition: '44.6%' },
                { position: '5% 95%', from: '#ff5fcb75', to: 'transparent', colorToPosition: '76.9%' },
                { position: '95% 5%', from: '#00d6f6a1', to: 'transparent', colorToPosition: '44.6%' },
                { position: '95% 5%', from: '#00d6f675', to: 'transparent', colorToPosition: '76.9%' },
                { position: '95% 95%', from: '#ffb76245', to: 'transparent', colorToPosition: '25.2%' },
                { position: '95% 95%', from: '#ffb7622d', to: 'transparent', colorToPosition: '43.4%' },
            ],
        })
    },
    laser: (builder) => {
        builder
            .meshGradient({
                background: '#030007',
                layers: [
                    { position: '50% 30%', size: '75% 2.5%', from: '#ff0051ec', to: 'transparent', colorToPosition: '72%' },
                    { position: '50% 30%', size: '75% 2.5%', from: '#ff0051cb', to: 'transparent', colorToPosition: '124%' },
                    { position: '50% 30%', size: '80% 14%', from: '#ff005145', to: 'transparent', colorToPosition: '72%' },
                    { position: '50% 30%', size: '80% 14%', from: '#ff00512d', to: 'transparent', colorToPosition: '124%' },
                    { position: '50% 68%', size: '75% 2.5%', from: '#00e8ffec', to: 'transparent', colorToPosition: '72%' },
                    { position: '50% 68%', size: '75% 2.5%', from: '#00e8ffcb', to: 'transparent', colorToPosition: '124%' },
                    { position: '50% 68%', size: '80% 14%', from: '#00e8ff45', to: 'transparent', colorToPosition: '72%' },
                    { position: '50% 68%', size: '80% 14%', from: '#00e8ff2d', to: 'transparent', colorToPosition: '124%' },
                    { position: '50% 50%', from: '#7f00ff39', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '50% 50%', from: '#7f00ff24', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.8 })
    },
    arcade: (builder) => {
        builder
            .meshGradient({
                background: '#130030',
                layers: [
                    { position: '15% 20%', from: '#ff00af8f', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '15% 20%', from: '#ff00af65', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '50% 60%', from: '#7b45a98f', to: 'transparent', colorToPosition: '36%' },
                    { position: '50% 60%', from: '#7b45a965', to: 'transparent', colorToPosition: '62%' },
                    { position: '90% 90%', from: '#0086d08f', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 90%', from: '#0086d065', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .dots({ color: '#ffffff', size: '14px', opacity: 0.12 })
    },
    hologram: (builder) => {
        builder
            .meshGradient({
                background: '#061629',
                layers: [
                    { position: '25% 30%', from: '#2bf5ffa1', to: 'transparent', colorToPosition: '36%' },
                    { position: '25% 30%', from: '#2bf5ff75', to: 'transparent', colorToPosition: '62%' },
                    { position: '80% 25%', from: '#a273ff7e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '80% 25%', from: '#a273ff57', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '70% 90%', from: '#ff80dd7e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '70% 90%', from: '#ff80dd57', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .grid({ color: '#5ef2ff', size: '20px', opacity: 0.12 })
    },
    'grid-runner': (builder) => {
        builder
            .meshGradient({
                background: '#000816',
                layers: [
                    { position: '50% 110%', from: '#00b5ff7e', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '50% 110%', from: '#00b5ff57', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '50% 40%', from: '#00346ea1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '50% 40%', from: '#00346e75', to: 'transparent', colorToPosition: '74.4%' },
                ],
            })
            .grid({ color: '#00e5ff', size: '36px', opacity: 0.28 })
            .vignette({ intensity: 0.6, spread: 0.45 })
    },
    matrix: (builder) => {
        builder
            .meshGradient({
                background: '#000a04',
                layers: [
                    { position: '50% 0%', from: '#00ff4f39', to: 'transparent', colorToPosition: '36%' },
                    { position: '50% 0%', from: '#00ff4f24', to: 'transparent', colorToPosition: '62%' },
                    { position: '30% 60%', from: '#00ac2145', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '30% 60%', from: '#00ac212d', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '70% 50%', from: '#003c0da1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '70% 50%', from: '#003c0d75', to: 'transparent', colorToPosition: '74.4%' },
                ],
            })
            .dots({ color: '#39ff88', size: '10px', opacity: 0.18 })
            .vignette({ intensity: 0.6, spread: 0.45 })
    },
    electric: (builder) => {
        builder
            .meshGradient({
                background: '#03021d',
                layers: [
                    { position: '50% 50%', from: '#ffffff99', to: 'transparent', colorToPosition: '10%' },
                    { position: '50% 50%', from: '#00e4ffa1', to: 'transparent', colorToPosition: '23%' },
                    { position: '50% 50%', from: '#00e4ff75', to: 'transparent', colorToPosition: '39.7%' },
                    { position: '50% 50%', from: '#244fffa1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '50% 50%', from: '#244fff75', to: 'transparent', colorToPosition: '76.9%' },
                ],
            })
            .grain({ intensity: 0.8 })
    },
    ultraviolet: (builder) => {
        builder
            .meshGradient({
                background: '#130033',
                layers: [
                    { position: '80% 20%', from: '#ff29ff7e', to: 'transparent', colorToPosition: '30.2%' },
                    { position: '80% 20%', from: '#ff29ff57', to: 'transparent', colorToPosition: '52.1%' },
                    { position: '25% 35%', from: '#8000ffa1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '25% 35%', from: '#8000ff75', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '70% 95%', from: '#cd00ff7e', to: 'transparent', colorToPosition: '36%' },
                    { position: '70% 95%', from: '#cd00ff57', to: 'transparent', colorToPosition: '62%' },
                ],
            })
            .grain({ intensity: 0.9 })
    },
    acid: (builder) => {
        builder
            .meshGradient({
                background: '#00150f',
                layers: [
                    { position: '15% 20%', from: '#d1ff00a1', to: 'transparent', colorToPosition: '36%' },
                    { position: '15% 20%', from: '#d1ff0075', to: 'transparent', colorToPosition: '62%' },
                    { position: '85% 80%', from: '#00ff998f', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 80%', from: '#00ff9965', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '90% 10%', from: '#00c4ff45', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '90% 10%', from: '#00c4ff2d', to: 'transparent', colorToPosition: '49.6%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    'neon-noir': (builder) => {
        builder
            .meshGradient({
                background: '#06060a',
                layers: [
                    { position: '0% 50%', from: '#ff005b7e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '0% 50%', from: '#ff005b57', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '100% 50%', from: '#00ddda7e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '100% 50%', from: '#00ddda57', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .grain({ intensity: 1.5 })
            .vignette({ intensity: 0.7, spread: 0.5 })
    },
    halo: (builder) => {
        builder
            .meshGradient({
                background: '#07070c',
                layers: [
                    {
                        shape: 'circle',
                        size: 'closest-side',
                        position: '50% 50%',
                        from: '#07070c',
                        to: 'transparent',
                        colorFromPosition: '56%',
                        colorToPosition: '74%',
                    },
                    {
                        shape: 'circle',
                        size: 'closest-side',
                        position: '50% 50%',
                        from: 'transparent',
                        to: '#07070c',
                        colorFromPosition: '66%',
                        colorToPosition: '98%',
                    },
                ],
            })
            .conicGradient({
                angle: '210deg',
                colors: ['#ff5f8f', '#ffb86b', '#7df0c5', '#4fa8ff', '#a66bff', '#ff5f8f'],
            })
            .grain({ intensity: 0.8 })
    },
    prism: (builder) => {
        builder
            .meshGradient({
                background: '#08080d',
                layers: [
                    {
                        position: '58% 38%',
                        size: '75% 105%',
                        from: 'transparent',
                        to: '#08080d',
                        colorFromPosition: '15%',
                    },
                ],
            })
            .linearGradient({
                angle: '118deg',
                colors: [
                    { color: '#ff3d5a00', position: '30%' },
                    { color: '#ff3d5a', position: '40%' },
                    { color: '#ff9a3d', position: '45%' },
                    { color: '#ffe45c', position: '50%' },
                    { color: '#5cf2a5', position: '55%' },
                    { color: '#3dbbff', position: '60%' },
                    { color: '#7a5cff', position: '66%' },
                    { color: '#7a5cff00', position: '80%' },
                ],
            })
            .grain({ intensity: 1.3 })
    },
    'striped-halo': (builder) => {
        builder
            .meshGradient({
                background: '#07070c',
                layers: [
                    {
                        shape: 'circle',
                        size: 'closest-side',
                        position: '50% 50%',
                        from: '#07070c',
                        to: 'transparent',
                        colorFromPosition: '50%',
                        colorToPosition: '76%',
                    },
                    {
                        shape: 'circle',
                        size: 'closest-side',
                        position: '50% 50%',
                        from: 'transparent',
                        to: '#07070c',
                        colorFromPosition: '72%',
                        colorToPosition: '104%',
                    },
                ],
            })
            .conicGradient({
                angle: '200deg',
                colors: ['#ff4f7b', '#ff9a4d', '#ffe27a', '#ff6bd0', '#8a5cff', '#ff4f7b'],
            })
            .lines({ color: '#07070c', angle: '0deg', strokeWidth: '4px', spacing: '7px', opacity: 1 })
    },
    'halo-ripples': (builder) => {
        builder
            .meshGradient({
                background: '#05070d',
                layers: [
                    {
                        shape: 'circle',
                        size: 'closest-side',
                        position: '50% 50%',
                        from: '#05070d',
                        to: 'transparent',
                        colorFromPosition: '46%',
                        colorToPosition: '74%',
                    },
                    {
                        shape: 'circle',
                        size: 'closest-side',
                        position: '50% 50%',
                        from: 'transparent',
                        to: '#05070d',
                        colorFromPosition: '70%',
                        colorToPosition: '106%',
                    },
                ],
            })
            .conicGradient({
                angle: '160deg',
                colors: ['#3df0ff', '#4d7bff', '#b06bff', '#ff6bd0', '#7dffcf', '#3df0ff'],
            })
            .waves({ color: '#05070d', size: '120px', amplitude: '9px', spacing: '10px', strokeWidth: '6px', opacity: 1 })
    },
    'halo-mesh': (builder) => {
        builder
            .meshGradient({
                background: '#08060a',
                layers: [
                    {
                        shape: 'circle',
                        size: 'closest-side',
                        position: '50% 50%',
                        from: '#08060a',
                        to: 'transparent',
                        colorFromPosition: '44%',
                        colorToPosition: '74%',
                    },
                    {
                        shape: 'circle',
                        size: 'closest-side',
                        position: '50% 50%',
                        from: 'transparent',
                        to: '#08060a',
                        colorFromPosition: '70%',
                        colorToPosition: '108%',
                    },
                ],
            })
            .conicGradient({
                angle: '30deg',
                colors: ['#ffd98a', '#ff7a4d', '#ff3d7a', '#a03dff', '#ff7a4d', '#ffd98a'],
            })
            .lines({ color: '#08060a', angle: '45deg', strokeWidth: '4px', spacing: '9px', opacity: 1 })
            .lines({ color: '#08060a', angle: '135deg', strokeWidth: '4px', spacing: '9px', opacity: 1 })
    },
    'prism-slats': (builder) => {
        builder
            .meshGradient({
                background: '#08080d',
                layers: [{ position: '50% 50%', size: '80% 110%', from: 'transparent', to: '#08080d', colorFromPosition: '15%' }],
            })
            .linearGradient({
                angle: '118deg',
                colors: [
                    { color: '#ff3d5a00', position: '24%' },
                    { color: '#ff3d5a', position: '36%' },
                    { color: '#ff9a3d', position: '43%' },
                    { color: '#ffe45c', position: '50%' },
                    { color: '#5cf2a5', position: '56%' },
                    { color: '#3dbbff', position: '63%' },
                    { color: '#7a5cff', position: '70%' },
                    { color: '#7a5cff00', position: '84%' },
                ],
            })
            .lines({ color: '#08080d', angle: '28deg', strokeWidth: '5px', spacing: '22px', opacity: 1 })
    },
    'prism-ripples': (builder) => {
        builder
            .meshGradient({
                background: '#08080d',
                layers: [{ position: '55% 45%', size: '80% 105%', from: 'transparent', to: '#08080d', colorFromPosition: '15%' }],
            })
            .linearGradient({
                angle: '118deg',
                colors: [
                    { color: '#ff3d5a00', position: '26%' },
                    { color: '#ff3d5a', position: '37%' },
                    { color: '#ff9a3d', position: '43%' },
                    { color: '#ffe45c', position: '49%' },
                    { color: '#5cf2a5', position: '55%' },
                    { color: '#3dbbff', position: '61%' },
                    { color: '#7a5cff', position: '68%' },
                    { color: '#7a5cff00', position: '82%' },
                ],
            })
            .waves({ color: '#08080d', angle: '28deg', size: '180px', amplitude: '14px', spacing: '14px', strokeWidth: '7px', opacity: 1 })
    },
    'paper-sun': (builder) => {
        builder
            .meshGradient({
                background: '#14041f',
                layers: [
                    {
                        shape: 'circle',
                        size: 'closest-side',
                        position: '50% 50%',
                        from: 'transparent',
                        to: '#14041fee',
                        colorFromPosition: '74%',
                        colorToPosition: '75%',
                    },
                ],
            })
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#ffe66b', position: '10%' },
                    { color: '#ff8a3d', position: '42%' },
                    { color: '#ff2f7e', position: '72%' },
                    { color: '#a01fd1', position: '95%' },
                ],
            })
            .lines({ color: '#14041f', angle: '0deg', strokeWidth: '5px', spacing: '16px', opacity: 1 })
    },
    'light-strings': (builder) => {
        builder
            .meshGradient({
                background: '#04060c',
                layers: [
                    { position: '50% 0%', size: '90% 45%', from: '#04060c', to: 'transparent', colorFromPosition: '10%' },
                    { position: '30% 110%', size: '60% 65%', from: '#04060c', to: 'transparent', colorFromPosition: '35%' },
                    { position: '80% 112%', size: '45% 45%', from: '#04060c', to: 'transparent', colorFromPosition: '35%' },
                ],
            })
            .linearGradient({
                angle: '96deg',
                colors: [
                    { color: '#04060c', position: '2%' },
                    { color: '#2bf0c0', position: '24%' },
                    { color: '#2b8dff', position: '46%' },
                    { color: '#8f5bff', position: '66%' },
                    { color: '#ff5fb0', position: '82%' },
                    { color: '#04060c', position: '100%' },
                ],
            })
            .lines({ color: '#04060c', angle: '90deg', strokeWidth: '7px', spacing: '9px', opacity: 1 })
    },
    'light-ripples': (builder) => {
        builder
            .meshGradient({
                background: '#06060b',
                layers: [{ position: '50% 50%', size: '85% 105%', from: 'transparent', to: '#06060b', colorFromPosition: '15%' }],
            })
            .linearGradient({
                angle: '110deg',
                colors: [
                    { color: '#ff3d6e', position: '15%' },
                    { color: '#ff9a3d', position: '35%' },
                    { color: '#ffe98a', position: '50%' },
                    { color: '#4fe0c0', position: '65%' },
                    { color: '#5b6bff', position: '85%' },
                ],
            })
            .waves({ color: '#06060b', size: '360px', amplitude: '30px', spacing: '14px', strokeWidth: '11px', opacity: 1 })
    },
    'light-leaks': (builder) => {
        builder
            .meshGradient({
                background: '#08080b',
                layers: [
                    { position: '62% 30%', size: '26% 45%', from: '#fff4e0', to: 'transparent' },
                    { position: '60% 35%', size: '55% 85%', from: '#ff8a4c', to: 'transparent' },
                    { position: '30% 90%', size: '65% 80%', from: '#6a3dff', to: 'transparent' },
                ],
            })
            .lines({ color: '#0b0b10', angle: '100deg', strokeWidth: '45px', spacing: '48px', opacity: 0.97 })
            .grain({ intensity: 0.9 })
    },
    'led-wall': (builder) => {
        builder
            .meshGradient({
                background: '#050508',
                layers: [
                    { position: '20% 85%', size: '50% 75%', from: '#ff3d81', to: 'transparent' },
                    { position: '55% 20%', size: '50% 75%', from: '#7a4dff', to: 'transparent' },
                    { position: '90% 75%', size: '50% 80%', from: '#22d3ff', to: 'transparent' },
                ],
            })
            .lines({ color: '#050508', angle: '90deg', strokeWidth: '6px', spacing: '10px', opacity: 1 })
            .lines({ color: '#050508', angle: '0deg', strokeWidth: '6px', spacing: '10px', opacity: 1 })
    },
    'moire-blue': (builder) => {
        builder
            .meshGradient({
                background: '#03061a',
                layers: [
                    { position: '50% 50%', size: '45% 70%', from: '#9fd0ff', to: 'transparent' },
                    { position: '50% 50%', size: '85% 110%', from: '#2457ff', to: 'transparent' },
                ],
            })
            .lines({ color: '#03061a', angle: '88deg', strokeWidth: '4px', spacing: '8px', opacity: 0.95 })
            .lines({ color: '#03061a', angle: '92deg', strokeWidth: '4px', spacing: '8px', opacity: 0.95 })
    },
    'moire-orchid': (builder) => {
        builder
            .meshGradient({
                background: '#0b0414',
                layers: [
                    { position: '30% 40%', size: '40% 60%', from: '#ffd0f0', to: 'transparent' },
                    { position: '40% 45%', size: '90% 115%', from: '#a02bff', to: 'transparent' },
                ],
            })
            .waves({
                color: '#0b0414',
                angle: '90deg',
                size: '360px',
                amplitude: '26px',
                spacing: '9px',
                strokeWidth: '4.5px',
                opacity: 0.92,
            })
            .lines({ color: '#0b0414', angle: '90deg', strokeWidth: '4px', spacing: '9px', opacity: 0.9 })
    },
    'barcode-light': (builder) => {
        builder
            .meshGradient({
                background: '#08090d',
                layers: [
                    { position: '50% 105%', size: '100% 60%', from: '#08090d', to: 'transparent', colorFromPosition: '35%' },
                    { position: '35% 0%', size: '45% 95%', from: '#9db4ff', to: 'transparent' },
                    { position: '75% 0%', size: '45% 80%', from: '#ff9ecb', to: 'transparent' },
                ],
            })
            .lines({ color: '#08090d', angle: '90deg', strokeWidth: '5px', spacing: '13px', opacity: 0.85 })
            .lines({ color: '#08090d', angle: '90deg', strokeWidth: '11px', spacing: '37px', opacity: 0.85 })
            .lines({ color: '#08090d', angle: '90deg', strokeWidth: '23px', spacing: '83px', opacity: 0.85 })
    },
    'violet-shutter': (builder) => {
        builder
            .linearGradient({
                direction: 'to top',
                colors: [
                    { color: '#00000000', position: '0%' },
                    { color: '#000000b0', position: '100%' },
                ],
                backgroundSize: '100% 28px',
            })
            .meshGradient({
                background: '#0c0620',
                layers: [
                    { position: '75% 30%', size: '40% 60%', from: '#ff9be8', to: 'transparent' },
                    { position: '65% 40%', size: '85% 110%', from: '#6b2bff', to: 'transparent' },
                ],
            })
            .lines({ color: '#ffffff', angle: '0deg', strokeWidth: '1px', spacing: '28px', opacity: 0.16 })
    },
    'warp-speed': (builder) => {
        builder
            .linearGradient({
                angle: '78deg',
                colors: [
                    { color: '#05040c', position: '8%' },
                    { color: '#05040c00', position: '45%' },
                    { color: '#05040c00', position: '70%' },
                    { color: '#05040c', position: '100%' },
                ],
            })
            .linearGradient({
                angle: '168deg',
                colors: [
                    { color: '#05040c', position: '12%' },
                    { color: '#3d5bff', position: '32%' },
                    { color: '#e9f0ff', position: '48%' },
                    { color: '#ff5fa8', position: '60%' },
                    { color: '#05040c', position: '84%' },
                ],
            })
            .lines({ color: '#05040c', angle: '168deg', strokeWidth: '4px', spacing: '7px', opacity: 0.95 })
            .lines({ color: '#05040c', angle: '168deg', strokeWidth: '9px', spacing: '31px', opacity: 0.8 })
    },
    'acid-slats': (builder) => {
        builder
            .meshGradient({
                background: '#0a0f05',
                layers: [
                    { position: '15% 15%', size: '45% 65%', from: '#f2ff6b', to: 'transparent' },
                    { position: '25% 25%', size: '85% 110%', from: '#5fd11f', to: 'transparent' },
                ],
            })
            .lines({ color: '#0a0f05', angle: '45deg', strokeWidth: '8px', spacing: '24px', opacity: 1 })
            .lines({ color: '#0a0f05', angle: '45deg', strokeWidth: '3px', spacing: '6px', opacity: 0.6 })
    },
    'red-alert': (builder) => {
        builder
            .meshGradient({
                background: '#0a0203',
                layers: [
                    { position: '50% 50%', size: '30% 45%', from: '#ffb3a3', to: 'transparent' },
                    { position: '50% 50%', size: '70% 90%', from: '#ff1f3a', to: 'transparent' },
                ],
            })
            .lines({ color: '#0a0203', angle: '135deg', strokeWidth: '22px', spacing: '30px', opacity: 0.96 })
            .vignette({ color: '#0a0203', intensity: 0.8, spread: 0.6 })
    },
    'neon-duet': (builder) => {
        builder
            .meshGradient({
                background: '#04050f',
                layers: [{ position: '50% 50%', size: '85% 85%', from: '#141a4a', to: 'transparent' }],
            })
            .waves({ color: '#d6fbff', size: '300px', amplitude: '34px', spacing: '120px', strokeWidth: '2px', opacity: 1 })
            .waves({ color: '#1fd6ff', size: '300px', amplitude: '34px', spacing: '120px', strokeWidth: '7px', opacity: 0.6 })
            .waves({ color: '#1fb0ff', size: '300px', amplitude: '34px', spacing: '120px', strokeWidth: '20px', opacity: 0.18 })
            .waves({ color: '#ffd6e6', size: '220px', amplitude: '26px', spacing: '120px', strokeWidth: '2px', opacity: 0.9 })
            .waves({ color: '#ff3d8a', size: '220px', amplitude: '26px', spacing: '120px', strokeWidth: '7px', opacity: 0.55 })
            .waves({ color: '#ff3d8a', size: '220px', amplitude: '26px', spacing: '120px', strokeWidth: '20px', opacity: 0.16 })
            .vignette({ color: '#04050f', intensity: 0.8, spread: 0.6 })
    },
    frequency: (builder) => {
        builder
            .meshGradient({
                background: '#04070a',
                layers: [
                    { position: '50% 50%', size: '60% 22%', from: '#f0ffe0', to: 'transparent' },
                    { position: '50% 50%', size: '85% 50%', from: '#3dff9e', to: 'transparent' },
                    { position: '50% 50%', size: '110% 85%', from: '#0a6b7a', to: 'transparent' },
                ],
            })
            .waves({ color: '#04070a', size: '46px', amplitude: '9px', spacing: '13px', strokeWidth: '6px', opacity: 0.95 })
    },
    'plasma-lines': (builder) => {
        builder
            .meshGradient({
                background: '#08060d',
                layers: [{ position: '50% 50%', size: '80% 100%', from: 'transparent', to: '#08060d', colorFromPosition: '20%' }],
            })
            .conicGradient({
                angle: '45deg',
                position: '50% 50%',
                colors: ['#ff5f3d', '#ffd23d', '#3dffb0', '#3d9bff', '#c03dff', '#ff5f3d'],
            })
            .waves({ color: '#08060d', angle: '45deg', size: '240px', amplitude: '26px', spacing: '18px', strokeWidth: '13px', opacity: 1 })
    },
    'horizon-strings': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#04050c', position: '18%' },
                    { color: '#3a2bd1', position: '40%' },
                    { color: '#ff5fa0', position: '49%' },
                    { color: '#fff3d6', position: '52%' },
                    { color: '#ff7a3d', position: '55%' },
                    { color: '#5a1248', position: '66%' },
                    { color: '#04050c', position: '84%' },
                ],
            })
            .waves({
                color: '#04050c',
                angle: '90deg',
                size: '340px',
                amplitude: '18px',
                spacing: '10px',
                strokeWidth: '6px',
                opacity: 0.95,
            })
            .vignette({ color: '#04050c', intensity: 0.9, spread: 0.7 })
    },
}
