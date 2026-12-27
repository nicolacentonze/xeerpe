import { PresetConfig } from '../../models/index.ts'

export const naturePresets: Record<string, PresetConfig> = {
    jungle: (builder) => {
        builder
            .meshGradient({
                background: '#02170b',
                layers: [
                    { position: '32% 8%', from: '#b2e25245', to: 'transparent', colorToPosition: '23%' },
                    { position: '32% 8%', from: '#b2e2522d', to: 'transparent', colorToPosition: '39.7%' },
                    { position: '18% 22%', from: '#008d3ba1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '18% 22%', from: '#008d3b75', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '85% 25%', from: '#005c2ba1', to: 'transparent', colorToPosition: '41.8%' },
                    { position: '85% 25%', from: '#005c2b75', to: 'transparent', colorToPosition: '71.9%' },
                    { position: '55% 90%', from: '#2a9d2e87', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '55% 90%', from: '#2a9d2e5e', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '92% 95%', from: '#002a19ec', to: 'transparent', colorToPosition: '36%' },
                    { position: '92% 95%', from: '#002a19cb', to: 'transparent', colorToPosition: '62%' },
                ],
            })
            .grain({ intensity: 1.3 })
            .vignette({ color: '#010804', intensity: 0.55, spread: 0.45 })
    },
    rainforest: (builder) => {
        builder
            .meshGradient({
                background: '#062016',
                layers: [
                    { position: '50% 0%', from: '#d6f0e239', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '50% 0%', from: '#d6f0e224', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '20% 35%', from: '#177f58a1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '20% 35%', from: '#177f5875', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '85% 60%', from: '#005e43a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 60%', from: '#005e4375', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '60% 30%', from: '#64b88660', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '60% 30%', from: '#64b88640', to: 'transparent', colorToPosition: '49.6%' },
                ],
            })
            .grain({ intensity: 1.1 })
            .vignette({ intensity: 0.4, spread: 0.4 })
    },
    forest: (builder) => {
        builder
            .meshGradient({
                background: '#0b291a',
                layers: [
                    { position: '72% 0%', from: '#a4d16c39', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '72% 0%', from: '#a4d16c24', to: 'transparent', colorToPosition: '49.6%' },
                    { position: '22% 30%', from: '#2f7643a1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '22% 30%', from: '#2f764375', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '80% 70%', from: '#195837a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 70%', from: '#19583775', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '95% 100%', from: '#041b0fec', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '95% 100%', from: '#041b0fcb', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .grain({ intensity: 1.2 })
            .vignette({ intensity: 0.4, spread: 0.45 })
    },
    pine: (builder) => {
        builder
            .meshGradient({
                background: '#07241f',
                layers: [
                    { position: '22% 18%', from: '#4da28b60', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '22% 18%', from: '#4da28b40', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '35% 40%', from: '#145b4da1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '35% 40%', from: '#145b4d75', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '85% 75%', from: '#0d4037a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 75%', from: '#0d403775', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '95% 100%', from: '#040f0dec', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '95% 100%', from: '#040f0dcb', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    moss: (builder) => {
        builder
            .meshGradient({
                background: '#394b15',
                layers: [
                    { position: '25% 25%', from: '#a2b9476f', to: 'transparent', colorToPosition: '36%' },
                    { position: '25% 25%', from: '#a2b9474b', to: 'transparent', colorToPosition: '62%' },
                    { position: '65% 55%', from: '#688c12a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '65% 55%', from: '#688c1275', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '95% 95%', from: '#1e2b06ec', to: 'transparent', colorToPosition: '36%' },
                    { position: '95% 95%', from: '#1e2b06cb', to: 'transparent', colorToPosition: '62%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.14, scale: 0.6 })
    },
    meadow: (builder) => {
        builder.meshGradient({
            background: '#9ad258',
            layers: [
                { position: '50% -10%', from: '#d6f0ffb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '50% -10%', from: '#d6f0ff88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '80% 40%', from: '#fff29ba1', to: 'transparent', colorToPosition: '28.8%' },
                { position: '80% 40%', from: '#fff29b75', to: 'transparent', colorToPosition: '49.6%' },
                { position: '20% 45%', from: '#e7f8a5a1', to: 'transparent', colorToPosition: '32.4%' },
                { position: '20% 45%', from: '#e7f8a575', to: 'transparent', colorToPosition: '55.8%' },
                { position: '50% 110%', from: '#54ab25a1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '50% 110%', from: '#54ab2575', to: 'transparent', colorToPosition: '68.2%' },
            ],
        })
    },
    bamboo: (builder) => {
        builder
            .linearGradient({
                angle: '90deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '22%' },
                    { color: '#ffffff26', position: '30%' },
                    { color: '#ffffff00', position: '38%' },
                    { color: '#ffffff00', position: '62%' },
                    { color: '#ffffff1c', position: '70%' },
                    { color: '#ffffff00', position: '78%' },
                ],
            })
            .meshGradient({
                background: '#bad66f',
                layers: [
                    { position: '25% 20%', from: '#f2f9d1b6', to: 'transparent', colorToPosition: '36%' },
                    { position: '25% 20%', from: '#f2f9d188', to: 'transparent', colorToPosition: '62%' },
                    { position: '80% 70%', from: '#8bba38a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 70%', from: '#8bba3875', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '5% 100%', from: '#568c1e7e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '5% 100%', from: '#568c1e57', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
    },
    desert: (builder) => {
        builder
            .meshGradient({
                background: '#ecb06d',
                layers: [
                    { position: '20% 15%', from: '#fff1d1b6', to: 'transparent', colorToPosition: '36%' },
                    { position: '20% 15%', from: '#fff1d188', to: 'transparent', colorToPosition: '62%' },
                    { position: '60% 40%', from: '#fcd297a1', to: 'transparent', colorToPosition: '36%' },
                    { position: '60% 40%', from: '#fcd29775', to: 'transparent', colorToPosition: '62%' },
                    { position: '90% 95%', from: '#cc7734a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#cc773475', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.8 })
    },
    dunes: (builder) => {
        builder
            .linearGradient({
                angle: '165deg',
                colors: [
                    { color: '#ffffff00', position: '0%' },
                    { color: '#ffffff00', position: '35%' },
                    { color: '#ffd9a826', position: '55%' },
                    { color: '#ffffff00', position: '75%' },
                ],
            })
            .meshGradient({
                background: 'transparent',
                layers: [
                    { position: '20% 10%', from: '#ffe2b07e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '20% 10%', from: '#ffe2b057', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '75% 70%', from: '#d9702a60', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '75% 70%', from: '#d9702a40', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .linearGradient({
                angle: '160deg',
                colors: [
                    { color: '#f5c48b', position: '0%' },
                    { color: '#e99a5e', position: '45%' },
                    { color: '#c96a3a', position: '70%' },
                    { color: '#8e3f22', position: '100%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    savanna: (builder) => {
        builder
            .meshGradient({
                background: '#e09718',
                layers: [
                    { position: '50% 20%', from: '#ffe18ca1', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '50% 20%', from: '#ffe18c75', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '90% 30%', from: '#f36b1d6f', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '90% 30%', from: '#f36b1d4b', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '15% 40%', from: '#f8c854a1', to: 'transparent', colorToPosition: '36%' },
                    { position: '15% 40%', from: '#f8c85475', to: 'transparent', colorToPosition: '62%' },
                    { position: '50% 110%', from: '#905210a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '50% 110%', from: '#90521075', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.9 })
    },
    canyon: (builder) => {
        builder
            .meshGradient({
                background: '#802a0a',
                layers: [
                    { position: '25% 15%', from: '#f8a4577e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '25% 15%', from: '#f8a45757', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '35% 40%', from: '#d15c27a1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '35% 40%', from: '#d15c2775', to: 'transparent', colorToPosition: '74.4%' },
                    { position: '90% 95%', from: '#401105ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#401105cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .noise({ octaves: 3, opacity: 0.1, scale: 0.5 })
            .vignette({ intensity: 0.35, spread: 0.4 })
    },
    glacier: (builder) => {
        builder.meshGradient({
            background: '#c9ecfa',
            layers: [
                { position: '25% 20%', from: '#ffffffec', to: 'transparent', colorToPosition: '36%' },
                { position: '25% 20%', from: '#ffffffcb', to: 'transparent', colorToPosition: '62%' },
                { position: '80% 70%', from: '#84d5f6a1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '80% 70%', from: '#84d5f675', to: 'transparent', colorToPosition: '68.2%' },
                { position: '95% 100%', from: '#39a9e16f', to: 'transparent', colorToPosition: '32.4%' },
                { position: '95% 100%', from: '#39a9e14b', to: 'transparent', colorToPosition: '55.8%' },
                { position: '60% 30%', from: '#e4f9ffec', to: 'transparent', colorToPosition: '28.8%' },
                { position: '60% 30%', from: '#e4f9ffcb', to: 'transparent', colorToPosition: '49.6%' },
            ],
        })
    },
    tundra: (builder) => {
        builder
            .meshGradient({
                background: '#c3cfcc',
                layers: [
                    { position: '30% 25%', from: '#f1f5f3b6', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '30% 25%', from: '#f1f5f388', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '80% 85%', from: '#8ba9a1a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '80% 85%', from: '#8ba9a175', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '85% 15%', from: '#b6c9d97e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '85% 15%', from: '#b6c9d957', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .grain({ intensity: 0.8 })
    },
    volcano: (builder) => {
        builder
            .meshGradient({
                background: '#120402',
                layers: [
                    { position: '50% 105%', from: '#ffbd1e6f', to: 'transparent', colorToPosition: '15.8%' },
                    { position: '50% 105%', from: '#ffbd1e4b', to: 'transparent', colorToPosition: '27.3%' },
                    { position: '50% 110%', from: '#ff3100a1', to: 'transparent', colorToPosition: '34.6%' },
                    { position: '50% 110%', from: '#ff310075', to: 'transparent', colorToPosition: '59.5%' },
                    { position: '50% 115%', from: '#be0000a1', to: 'transparent', colorToPosition: '50.4%' },
                    { position: '50% 115%', from: '#be000075', to: 'transparent', colorToPosition: '86.8%' },
                    { position: '20% 10%', from: '#3e0702ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '20% 10%', from: '#3e0702cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1.3 })
    },
    lava: (builder) => {
        builder
            .meshGradient({
                background: '#210301',
                layers: [
                    { position: '30% 35%', from: '#ffd0006f', to: 'transparent', colorToPosition: '18%' },
                    { position: '30% 35%', from: '#ffd0004b', to: 'transparent', colorToPosition: '31%' },
                    { position: '30% 40%', from: '#ff5b00a1', to: 'transparent', colorToPosition: '36%' },
                    { position: '30% 40%', from: '#ff5b0075', to: 'transparent', colorToPosition: '62%' },
                    { position: '80% 70%', from: '#ff0000a1', to: 'transparent', colorToPosition: '36%' },
                    { position: '80% 70%', from: '#ff000075', to: 'transparent', colorToPosition: '62%' },
                    { position: '95% 10%', from: '#820000ec', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '95% 10%', from: '#820000cb', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .grain({ intensity: 1.2 })
    },
    ocean: (builder) => {
        builder
            .meshGradient({
                background: '#002550',
                layers: [
                    { position: '25% 15%', from: '#00c3f17e', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '25% 15%', from: '#00c3f157', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '35% 35%', from: '#006dcaa1', to: 'transparent', colorToPosition: '44.6%' },
                    { position: '35% 35%', from: '#006dca75', to: 'transparent', colorToPosition: '76.9%' },
                    { position: '90% 95%', from: '#001a37ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '90% 95%', from: '#001a37cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 0.8 })
    },
    lagoon: (builder) => {
        builder.meshGradient({
            background: '#00b8af',
            layers: [
                { position: '25% 20%', from: '#cefff6b6', to: 'transparent', colorToPosition: '36%' },
                { position: '25% 20%', from: '#cefff688', to: 'transparent', colorToPosition: '62%' },
                { position: '60% 45%', from: '#67f8e7a1', to: 'transparent', colorToPosition: '36%' },
                { position: '60% 45%', from: '#67f8e775', to: 'transparent', colorToPosition: '62%' },
                { position: '95% 100%', from: '#00828ea1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '95% 100%', from: '#00828e75', to: 'transparent', colorToPosition: '68.2%' },
            ],
        })
    },
    'coral-reef': (builder) => {
        builder.meshGradient({
            background: '#ff826a',
            layers: [
                { position: '15% 15%', from: '#ffd8a8b6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '15% 15%', from: '#ffd8a888', to: 'transparent', colorToPosition: '68.2%' },
                { position: '90% 20%', from: '#ff497ba1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '90% 20%', from: '#ff497b75', to: 'transparent', colorToPosition: '68.2%' },
                { position: '50% 60%', from: '#ffac7fa1', to: 'transparent', colorToPosition: '28.8%' },
                { position: '50% 60%', from: '#ffac7f75', to: 'transparent', colorToPosition: '49.6%' },
                { position: '100% 110%', from: '#00c8c37e', to: 'transparent', colorToPosition: '32.4%' },
                { position: '100% 110%', from: '#00c8c357', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
    'deep-sea': (builder) => {
        builder
            .meshGradient({
                background: '#010819',
                layers: [
                    { position: '50% -10%', from: '#0ba8cb2d', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '50% -10%', from: '#0ba8cb1c', to: 'transparent', colorToPosition: '55.8%' },
                    { position: '50% 20%', from: '#003a64a1', to: 'transparent', colorToPosition: '46.8%' },
                    { position: '50% 20%', from: '#003a6475', to: 'transparent', colorToPosition: '80.6%' },
                    { position: '50% 110%', from: '#01040aec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '50% 110%', from: '#01040acb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    tropical: (builder) => {
        builder.meshGradient({
            background: '#00c3aa',
            layers: [
                { position: '8% 10%', from: '#ffd7058f', to: 'transparent', colorToPosition: '41.8%' },
                { position: '8% 10%', from: '#ffd70565', to: 'transparent', colorToPosition: '71.9%' },
                { position: '95% 15%', from: '#ff6f728f', to: 'transparent', colorToPosition: '39.6%' },
                { position: '95% 15%', from: '#ff6f7265', to: 'transparent', colorToPosition: '68.2%' },
                { position: '85% 100%', from: '#00e4f97e', to: 'transparent', colorToPosition: '39.6%' },
                { position: '85% 100%', from: '#00e4f957', to: 'transparent', colorToPosition: '68.2%' },
                { position: '40% 70%', from: '#7ff3c17e', to: 'transparent', colorToPosition: '28.8%' },
                { position: '40% 70%', from: '#7ff3c157', to: 'transparent', colorToPosition: '49.6%' },
            ],
        })
    },
    autumn: (builder) => {
        builder
            .meshGradient({
                background: '#812600',
                layers: [
                    { position: '20% 20%', from: '#fba110a1', to: 'transparent', colorToPosition: '36%' },
                    { position: '20% 20%', from: '#fba11075', to: 'transparent', colorToPosition: '62%' },
                    { position: '70% 40%', from: '#eb5b00a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '70% 40%', from: '#eb5b0075', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '95% 100%', from: '#4e1000ec', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '95% 100%', from: '#4e1000cb', to: 'transparent', colorToPosition: '68.2%' },
                ],
            })
            .grain({ intensity: 1 })
    },
    'cherry-blossom': (builder) => {
        builder.meshGradient({
            background: '#ffe1ec',
            layers: [
                { position: '25% 25%', from: '#fff7faec', to: 'transparent', colorToPosition: '36%' },
                { position: '25% 25%', from: '#fff7facb', to: 'transparent', colorToPosition: '62%' },
                { position: '80% 25%', from: '#ffb9d5b6', to: 'transparent', colorToPosition: '36%' },
                { position: '80% 25%', from: '#ffb9d588', to: 'transparent', colorToPosition: '62%' },
                { position: '70% 95%', from: '#fe9ec58f', to: 'transparent', colorToPosition: '36%' },
                { position: '70% 95%', from: '#fe9ec565', to: 'transparent', colorToPosition: '62%' },
                { position: '5% 90%', from: '#ead7ff6f', to: 'transparent', colorToPosition: '32.4%' },
                { position: '5% 90%', from: '#ead7ff4b', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
    'lavender-field': (builder) => {
        builder
            .meshGradient({
                background: '#8f79cc',
                layers: [
                    { position: '50% -10%', from: '#f4c3eb7e', to: 'transparent', colorToPosition: '36%' },
                    { position: '50% -10%', from: '#f4c3eb57', to: 'transparent', colorToPosition: '62%' },
                    { position: '25% 40%', from: '#c4aff8a1', to: 'transparent', colorToPosition: '36%' },
                    { position: '25% 40%', from: '#c4aff875', to: 'transparent', colorToPosition: '62%' },
                    { position: '70% 110%', from: '#5c39a5a1', to: 'transparent', colorToPosition: '43.2%' },
                    { position: '70% 110%', from: '#5c39a575', to: 'transparent', colorToPosition: '74.4%' },
                ],
            })
            .grain({ intensity: 0.6 })
    },
    sunflower: (builder) => {
        builder.meshGradient({
            background: '#ffbc00',
            layers: [
                { position: '25% 20%', from: '#fff19bb6', to: 'transparent', colorToPosition: '36%' },
                { position: '25% 20%', from: '#fff19b88', to: 'transparent', colorToPosition: '62%' },
                { position: '80% 75%', from: '#ff8e00a1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '80% 75%', from: '#ff8e0075', to: 'transparent', colorToPosition: '68.2%' },
                { position: '10% 115%', from: '#79b2346f', to: 'transparent', colorToPosition: '28.8%' },
                { position: '10% 115%', from: '#79b2344b', to: 'transparent', colorToPosition: '49.6%' },
            ],
        })
    },
    wheat: (builder) => {
        builder
            .meshGradient({
                background: '#e6bc7b',
                layers: [
                    { position: '25% 20%', from: '#fff3d1b6', to: 'transparent', colorToPosition: '36%' },
                    { position: '25% 20%', from: '#fff3d188', to: 'transparent', colorToPosition: '62%' },
                    { position: '85% 85%', from: '#cf9843a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 85%', from: '#cf984375', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '70% 30%', from: '#f9e2b0ec', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '70% 30%', from: '#f9e2b0cb', to: 'transparent', colorToPosition: '49.6%' },
                ],
            })
            .grain({ intensity: 0.9 })
    },
    'dune-lines': (builder) => {
        builder
            .meshGradient({
                background: '#2a0f0a',
                layers: [
                    { position: '75% 5%', size: '35% 50%', from: '#fff0c4', to: 'transparent' },
                    { position: '68% 15%', size: '80% 100%', from: '#f08a3d', to: 'transparent' },
                    { position: '10% 100%', size: '70% 80%', from: '#8a2b2b', to: 'transparent' },
                ],
            })
            .waves({
                color: '#2a0f0a',
                angle: '-10deg',
                size: '640px',
                amplitude: '58px',
                spacing: '16px',
                strokeWidth: '9px',
                opacity: 0.55,
            })
            .grain({ intensity: 1.2 })
    },
    'lava-flow': (builder) => {
        builder
            .meshGradient({
                background: '#4a0800',
                layers: [
                    { position: '35% 60%', size: '40% 55%', from: '#fff0a0', to: 'transparent' },
                    { position: '45% 55%', size: '80% 100%', from: '#ff5a0a', to: 'transparent' },
                ],
            })
            .waves({
                color: '#0f0302',
                angle: '-18deg',
                size: '320px',
                amplitude: '24px',
                spacing: '36px',
                strokeWidth: '26px',
                opacity: 0.97,
            })
            .grain({ intensity: 1.5 })
    },
    'midnight-river': (builder) => {
        builder
            .meshGradient({
                background: '#02060f',
                layers: [
                    { position: '20% 20%', size: '45% 60%', from: '#8ad6ff', to: 'transparent' },
                    { position: '35% 35%', size: '80% 95%', from: '#1a4fd1', to: 'transparent' },
                    { position: '95% 95%', size: '55% 65%', from: '#0fb8a0', to: 'transparent' },
                ],
            })
            .waves({
                color: '#02060f',
                angle: '42deg',
                size: '500px',
                amplitude: '46px',
                spacing: '20px',
                strokeWidth: '12px',
                opacity: 0.95,
            })
    },
    'emerald-flow': (builder) => {
        builder
            .meshGradient({
                background: '#020d0a',
                layers: [
                    { position: '80% 75%', size: '35% 50%', from: '#d6ffb8', to: 'transparent' },
                    { position: '72% 70%', size: '80% 100%', from: '#0fae6b', to: 'transparent' },
                    { position: '10% 10%', size: '55% 65%', from: '#0a5a6b', to: 'transparent' },
                ],
            })
            .waves({
                color: '#020d0a',
                angle: '70deg',
                size: '380px',
                amplitude: '46px',
                spacing: '15px',
                strokeWidth: '10px',
                opacity: 0.94,
            })
    },
    heatwave: (builder) => {
        builder
            .meshGradient({
                background: '#0c0408',
                layers: [
                    { position: '50% 105%', size: '45% 60%', from: '#fff08a', to: 'transparent' },
                    { position: '50% 108%', size: '75% 95%', from: '#ff5a1f', to: 'transparent' },
                    { position: '50% 110%', size: '110% 130%', from: '#b01060', to: 'transparent' },
                ],
            })
            .waves({
                color: '#0c0408',
                angle: '90deg',
                size: '180px',
                amplitude: '12px',
                spacing: '15px',
                strokeWidth: '9px',
                opacity: 0.92,
            })
    },
    'deep-louvre': (builder) => {
        builder
            .linearGradient({
                angle: '115deg',
                colors: [
                    { color: '#02070cdd', position: '0%' },
                    { color: '#02070c00', position: '45%' },
                    { color: '#02070cee', position: '100%' },
                ],
            })
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#7ff5e0', position: '0%' },
                    { color: '#1a9db8', position: '35%' },
                    { color: '#0b3a6b', position: '70%' },
                    { color: '#040d1c', position: '100%' },
                ],
            })
            .lines({ color: '#02070c', angle: '172deg', strokeWidth: '17px', spacing: '26px', opacity: 0.88 })
    },
    seaside: (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#eef8ff', position: '0%' },
                    { color: '#eef8ff', position: '60%' },
                    { color: '#8ccbee', position: '60%' },
                    { color: '#4f9fd4', position: '100%' },
                ],
            })
            .waves({
                color: '#eef8ff',
                size: '620px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '150px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#eef8ff',
                size: '460px',
                amplitude: '16px',
                spacing: '400px',
                strokeWidth: '214px',
                opacity: 0.55,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#eef8ff',
                size: '780px',
                amplitude: '18px',
                spacing: '400px',
                strokeWidth: '280px',
                opacity: 0.4,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#eef8ff',
                size: '540px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '340px',
                opacity: 0.3,
                backgroundSize: 'auto 100%',
            })
    },
    'calm-sea': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#fdf6ec', position: '0%' },
                    { color: '#f3fbfa', position: '34%' },
                    { color: '#f3fbfa', position: '60%' },
                    { color: '#a6e0de', position: '60%' },
                    { color: '#5cb9c4', position: '100%' },
                ],
            })
            .waves({
                color: '#f3fbfa',
                size: '900px',
                amplitude: '6px',
                spacing: '400px',
                strokeWidth: '150px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({ color: '#f3fbfa', size: '170px', amplitude: '3px', spacing: '14px', strokeWidth: '2px', opacity: 0.42 })
    },
    shoreline: (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#fbf0dc', position: '0%' },
                    { color: '#fbf0dc', position: '60%' },
                    { color: '#a5e6dc', position: '60%' },
                    { color: '#4fb8cb', position: '100%' },
                ],
            })
            .waves({
                color: '#fbf0dc',
                size: '640px',
                amplitude: '18px',
                spacing: '400px',
                strokeWidth: '166px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#ffffff',
                size: '640px',
                amplitude: '18px',
                spacing: '400px',
                strokeWidth: '180px',
                opacity: 0.95,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#fbf0dc',
                size: '640px',
                amplitude: '18px',
                spacing: '400px',
                strokeWidth: '208px',
                opacity: 0.55,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#ffffff',
                size: '460px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '262px',
                opacity: 0.3,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#ffffff',
                size: '460px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '274px',
                opacity: 0.35,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#ffffff',
                size: '780px',
                amplitude: '16px',
                spacing: '400px',
                strokeWidth: '334px',
                opacity: 0.2,
                backgroundSize: 'auto 100%',
            })
    },
    'turquoise-bay': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#e9fbf7', position: '0%' },
                    { color: '#e9fbf7', position: '60%' },
                    { color: '#6fe0cf', position: '60%' },
                    { color: '#35b3b9', position: '100%' },
                ],
            })
            .waves({
                color: '#e9fbf7',
                size: '260px',
                amplitude: '12px',
                spacing: '400px',
                strokeWidth: '160px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#e9fbf7',
                size: '340px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '220px',
                opacity: 0.5,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#e9fbf7',
                size: '220px',
                amplitude: '10px',
                spacing: '400px',
                strokeWidth: '284px',
                opacity: 0.4,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#e9fbf7',
                size: '300px',
                amplitude: '12px',
                spacing: '400px',
                strokeWidth: '344px',
                opacity: 0.3,
                backgroundSize: 'auto 100%',
            })
    },
    'shallow-water': (builder) => {
        builder
            .waves({
                color: '#ffffff',
                angle: '18deg',
                size: '150px',
                amplitude: '15px',
                spacing: '58px',
                strokeWidth: '3px',
                opacity: 0.4,
            })
            .waves({
                color: '#ffffff',
                angle: '-24deg',
                size: '190px',
                amplitude: '18px',
                spacing: '66px',
                strokeWidth: '3px',
                opacity: 0.35,
            })
            .meshGradient({
                background: '#a8ebe4',
                layers: [
                    { position: '15% 0%', size: '80% 90%', from: '#e4fbf3', to: 'transparent' },
                    { position: '100% 100%', size: '80% 90%', from: '#6fcfe0', to: 'transparent' },
                ],
            })
    },
    'sunset-sea': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#ffcfc4', position: '0%' },
                    { color: '#ffe8d2', position: '32%' },
                    { color: '#ffe8d2', position: '60%' },
                    { color: '#ffb39c', position: '60%' },
                    { color: '#b98ac0', position: '100%' },
                ],
            })
            .waves({
                color: '#ffe8d2',
                size: '620px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '150px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#ffe8d2',
                size: '460px',
                amplitude: '16px',
                spacing: '400px',
                strokeWidth: '214px',
                opacity: 0.55,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#ffe8d2',
                size: '780px',
                amplitude: '18px',
                spacing: '400px',
                strokeWidth: '280px',
                opacity: 0.4,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#ffe8d2',
                size: '540px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '340px',
                opacity: 0.3,
                backgroundSize: 'auto 100%',
            })
            .waves({ color: '#ffe8d2', size: '170px', amplitude: '3px', spacing: '14px', strokeWidth: '2px', opacity: 0.3 })
    },
    'morning-tide': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#fff4e8', position: '0%' },
                    { color: '#fff4e8', position: '60%' },
                    { color: '#c3deea', position: '60%' },
                    { color: '#7fb3d0', position: '100%' },
                ],
            })
            .waves({
                color: '#fff4e8',
                size: '560px',
                amplitude: '16px',
                spacing: '400px',
                strokeWidth: '200px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#fff4e8',
                size: '820px',
                amplitude: '20px',
                spacing: '400px',
                strokeWidth: '262px',
                opacity: 0.5,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#fff4e8',
                size: '480px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '326px',
                opacity: 0.35,
                backgroundSize: 'auto 100%',
            })
    },
    'night-sea': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#0b1730', position: '0%' },
                    { color: '#0b1730', position: '60%' },
                    { color: '#4a9bd0', position: '60%' },
                    { color: '#1b5c90', position: '100%' },
                ],
            })
            .waves({
                color: '#0b1730',
                size: '620px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '150px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#0b1730',
                size: '460px',
                amplitude: '16px',
                spacing: '400px',
                strokeWidth: '214px',
                opacity: 0.55,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#0b1730',
                size: '780px',
                amplitude: '18px',
                spacing: '400px',
                strokeWidth: '280px',
                opacity: 0.4,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#0b1730',
                size: '540px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '340px',
                opacity: 0.3,
                backgroundSize: 'auto 100%',
            })
            .stars({ color: '#ffffff', count: 16, seed: 9, strokeWidth: '1.3px', opacity: 0.55 })
    },
    'deep-tide': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#05262c', position: '0%' },
                    { color: '#05262c', position: '60%' },
                    { color: '#2fa79f', position: '60%' },
                    { color: '#0f6468', position: '100%' },
                ],
            })
            .waves({
                color: '#05262c',
                size: '560px',
                amplitude: '16px',
                spacing: '400px',
                strokeWidth: '200px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#05262c',
                size: '820px',
                amplitude: '20px',
                spacing: '400px',
                strokeWidth: '262px',
                opacity: 0.5,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#05262c',
                size: '480px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '326px',
                opacity: 0.35,
                backgroundSize: 'auto 100%',
            })
    },
    'rolling-hills': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#f4faef', position: '0%' },
                    { color: '#f4faef', position: '60%' },
                    { color: '#b4dda6', position: '60%' },
                    { color: '#74b47c', position: '100%' },
                ],
            })
            .waves({
                color: '#f4faef',
                size: '560px',
                amplitude: '26px',
                spacing: '400px',
                strokeWidth: '130px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#f4faef',
                size: '420px',
                amplitude: '22px',
                spacing: '400px',
                strokeWidth: '200px',
                opacity: 0.5,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#f4faef',
                size: '700px',
                amplitude: '30px',
                spacing: '400px',
                strokeWidth: '262px',
                opacity: 0.4,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#f4faef',
                size: '500px',
                amplitude: '20px',
                spacing: '400px',
                strokeWidth: '334px',
                opacity: 0.3,
                backgroundSize: 'auto 100%',
            })
    },
    'misty-peaks': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#f3f6f9', position: '0%' },
                    { color: '#f3f6f9', position: '60%' },
                    { color: '#a9bccd', position: '60%' },
                    { color: '#869db3', position: '100%' },
                ],
            })
            .waves({
                color: '#f3f6f9',
                size: '420px',
                amplitude: '26px',
                spacing: '400px',
                strokeWidth: '150px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#f3f6f9',
                size: '300px',
                amplitude: '20px',
                spacing: '400px',
                strokeWidth: '216px',
                opacity: 0.5,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#f3f6f9',
                size: '520px',
                amplitude: '30px',
                spacing: '400px',
                strokeWidth: '276px',
                opacity: 0.4,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#f3f6f9',
                size: '360px',
                amplitude: '20px',
                spacing: '400px',
                strokeWidth: '338px',
                opacity: 0.3,
                backgroundSize: 'auto 100%',
            })
    },
    'sand-hills': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#fdf5e8', position: '0%' },
                    { color: '#fdf5e8', position: '60%' },
                    { color: '#efd0a2', position: '60%' },
                    { color: '#d3a672', position: '100%' },
                ],
            })
            .waves({
                color: '#fdf5e8',
                size: '900px',
                amplitude: '30px',
                spacing: '400px',
                strokeWidth: '140px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#fdf5e8',
                size: '660px',
                amplitude: '28px',
                spacing: '400px',
                strokeWidth: '216px',
                opacity: 0.5,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#fdf5e8',
                size: '1100px',
                amplitude: '34px',
                spacing: '400px',
                strokeWidth: '290px',
                opacity: 0.4,
                backgroundSize: 'auto 100%',
            })
    },
    'dusk-hills': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#1d1836', position: '0%' },
                    { color: '#1d1836', position: '60%' },
                    { color: '#9a6bb5', position: '60%' },
                    { color: '#54407f', position: '100%' },
                ],
            })
            .waves({
                color: '#1d1836',
                size: '560px',
                amplitude: '26px',
                spacing: '400px',
                strokeWidth: '130px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#1d1836',
                size: '420px',
                amplitude: '22px',
                spacing: '400px',
                strokeWidth: '200px',
                opacity: 0.5,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#1d1836',
                size: '700px',
                amplitude: '30px',
                spacing: '400px',
                strokeWidth: '262px',
                opacity: 0.4,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#1d1836',
                size: '500px',
                amplitude: '20px',
                spacing: '400px',
                strokeWidth: '334px',
                opacity: 0.3,
                backgroundSize: 'auto 100%',
            })
    },
    'sea-breeze': (builder) => {
        builder
            .meshGradient({
                background: '#dff3fb',
                layers: [
                    { position: '10% 0%', size: '75% 85%', from: '#ffffff', to: 'transparent' },
                    { position: '95% 20%', size: '65% 85%', from: '#b5e6ee', to: 'transparent' },
                    { position: '60% 110%', size: '90% 70%', from: '#98d3ee', to: 'transparent' },
                ],
            })
            .grain({ intensity: 0.6 })
    },
    'beach-morning': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#cfeaf8', position: '0%' },
                    { color: '#eaf6f6', position: '38%' },
                    { color: '#fff3df', position: '68%' },
                    { color: '#fbdcae', position: '100%' },
                ],
            })
            .grain({ intensity: 0.6 })
    },
}
