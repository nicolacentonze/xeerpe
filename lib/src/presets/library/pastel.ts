import { PresetConfig } from '../../models/index.ts'

export const pastelPresets: Record<string, PresetConfig> = {
    cotton: (builder) => {
        builder.meshGradient({
            background: '#fbf7f4',
            layers: [
                { position: '15% 20%', from: '#ffe3ecb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '15% 20%', from: '#ffe3ec88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '85% 80%', from: '#e3ecffb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '85% 80%', from: '#e3ecff88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '80% 15%', from: '#fff6dca1', to: 'transparent', colorToPosition: '32.4%' },
                { position: '80% 15%', from: '#fff6dc75', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
    marshmallow: (builder) => {
        builder.meshGradient({
            background: '#fff4f6',
            layers: [
                { position: '20% 80%', from: '#ffd4e4b6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '20% 80%', from: '#ffd4e488', to: 'transparent', colorToPosition: '68.2%' },
                { position: '80% 20%', from: '#fff0c2b6', to: 'transparent', colorToPosition: '36%' },
                { position: '80% 20%', from: '#fff0c288', to: 'transparent', colorToPosition: '62%' },
                { position: '50% 45%', from: '#ffffffec', to: 'transparent', colorToPosition: '28.8%' },
                { position: '50% 45%', from: '#ffffffcb', to: 'transparent', colorToPosition: '49.6%' },
            ],
        })
    },
    'lavender-haze': (builder) => {
        builder.meshGradient({
            background: '#e9e0ff',
            layers: [
                { position: '15% 20%', from: '#cebaffb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '15% 20%', from: '#cebaff88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '90% 30%', from: '#ffd7f7a1', to: 'transparent', colorToPosition: '36%' },
                { position: '90% 30%', from: '#ffd7f775', to: 'transparent', colorToPosition: '62%' },
                { position: '60% 100%', from: '#d4e6ffb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '60% 100%', from: '#d4e6ff88', to: 'transparent', colorToPosition: '68.2%' },
            ],
        })
    },
    'peach-fuzz': (builder) => {
        builder
            .meshGradient({
                background: '#ffd7bd',
                layers: [
                    { position: '20% 80%', from: '#ffbb8eb6', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '20% 80%', from: '#ffbb8e88', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '75% 20%', from: '#ffe9d8b6', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '75% 20%', from: '#ffe9d888', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '95% 95%', from: '#ffc7afa1', to: 'transparent', colorToPosition: '32.4%' },
                    { position: '95% 95%', from: '#ffc7af75', to: 'transparent', colorToPosition: '55.8%' },
                ],
            })
            .grain({ intensity: 0.5 })
    },
    'baby-blue': (builder) => {
        builder.meshGradient({
            background: '#d9efff',
            layers: [
                { position: '20% 25%', from: '#b3ddffb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '20% 25%', from: '#b3ddff88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '75% 30%', from: '#f2f9ffcf', to: 'transparent', colorToPosition: '36%' },
                { position: '75% 30%', from: '#f2f9ffa4', to: 'transparent', colorToPosition: '62%' },
                { position: '70% 95%', from: '#c5e9f8b6', to: 'transparent', colorToPosition: '36%' },
                { position: '70% 95%', from: '#c5e9f888', to: 'transparent', colorToPosition: '62%' },
            ],
        })
    },
    'mint-cream': (builder) => {
        builder.meshGradient({
            background: '#e0f9ef',
            layers: [
                { position: '15% 25%', from: '#b9f2d9b6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '15% 25%', from: '#b9f2d988', to: 'transparent', colorToPosition: '68.2%' },
                { position: '70% 35%', from: '#fbfff8cf', to: 'transparent', colorToPosition: '36%' },
                { position: '70% 35%', from: '#fbfff8a4', to: 'transparent', colorToPosition: '62%' },
                { position: '90% 95%', from: '#cef3ffa1', to: 'transparent', colorToPosition: '36%' },
                { position: '90% 95%', from: '#cef3ff75', to: 'transparent', colorToPosition: '62%' },
            ],
        })
    },
    blush: (builder) => {
        builder.meshGradient({
            background: '#ffe0e5',
            layers: [
                { position: '20% 25%', from: '#ffc1ceb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '20% 25%', from: '#ffc1ce88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '80% 30%', from: '#fff2e6cf', to: 'transparent', colorToPosition: '36%' },
                { position: '80% 30%', from: '#fff2e6a4', to: 'transparent', colorToPosition: '62%' },
                { position: '70% 100%', from: '#fdc5dda1', to: 'transparent', colorToPosition: '36%' },
                { position: '70% 100%', from: '#fdc5dd75', to: 'transparent', colorToPosition: '62%' },
            ],
        })
    },
    lilac: (builder) => {
        builder.meshGradient({
            background: '#eddbfa',
            layers: [
                { position: '20% 70%', from: '#dabdf6b6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '20% 70%', from: '#dabdf688', to: 'transparent', colorToPosition: '68.2%' },
                { position: '75% 25%', from: '#f8ebffcf', to: 'transparent', colorToPosition: '36%' },
                { position: '75% 25%', from: '#f8ebffa4', to: 'transparent', colorToPosition: '62%' },
                { position: '95% 90%', from: '#ecc6f4a1', to: 'transparent', colorToPosition: '32.4%' },
                { position: '95% 90%', from: '#ecc6f475', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
    sorbet: (builder) => {
        builder.meshGradient({
            background: '#fff1e4',
            layers: [
                { position: '10% 15%', from: '#ffbfa1b6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '10% 15%', from: '#ffbfa188', to: 'transparent', colorToPosition: '68.2%' },
                { position: '90% 25%', from: '#ffafc6b6', to: 'transparent', colorToPosition: '36%' },
                { position: '90% 25%', from: '#ffafc688', to: 'transparent', colorToPosition: '62%' },
                { position: '50% 100%', from: '#fff09bb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '50% 100%', from: '#fff09b88', to: 'transparent', colorToPosition: '68.2%' },
            ],
        })
    },
    candy: (builder) => {
        builder.meshGradient({
            background: '#ffe8f4',
            layers: [
                { position: '10% 20%', from: '#ffaedbb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '10% 20%', from: '#ffaedb88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '90% 25%', from: '#abe6ffb6', to: 'transparent', colorToPosition: '36%' },
                { position: '90% 25%', from: '#abe6ff88', to: 'transparent', colorToPosition: '62%' },
                { position: '50% 100%', from: '#dbc0ffb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '50% 100%', from: '#dbc0ff88', to: 'transparent', colorToPosition: '68.2%' },
            ],
        })
    },
    cloud: (builder) => {
        builder.meshGradient({
            background: '#f2f5fa',
            layers: [
                { position: '30% 35%', from: '#ffffffec', to: 'transparent', colorToPosition: '36%' },
                { position: '30% 35%', from: '#ffffffcb', to: 'transparent', colorToPosition: '62%' },
                { position: '85% 80%', from: '#dee6f4b6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '85% 80%', from: '#dee6f488', to: 'transparent', colorToPosition: '68.2%' },
                { position: '80% 20%', from: '#ffffffec', to: 'transparent', colorToPosition: '28.8%' },
                { position: '80% 20%', from: '#ffffffcb', to: 'transparent', colorToPosition: '49.6%' },
            ],
        })
    },
    powder: (builder) => {
        builder
            .meshGradient({
                background: '#e5ecf7',
                layers: [
                    { position: '15% 85%', from: '#fad7e7a1', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '15% 85%', from: '#fad7e775', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '85% 20%', from: '#d4e2f8b6', to: 'transparent', colorToPosition: '39.6%' },
                    { position: '85% 20%', from: '#d4e2f888', to: 'transparent', colorToPosition: '68.2%' },
                    { position: '50% 50%', from: '#ffffffb6', to: 'transparent', colorToPosition: '28.8%' },
                    { position: '50% 50%', from: '#ffffff88', to: 'transparent', colorToPosition: '49.6%' },
                ],
            })
            .grain({ intensity: 0.5 })
    },
    rosewater: (builder) => {
        builder.meshGradient({
            background: '#fde6e8',
            layers: [
                { position: '85% 80%', from: '#fac4ceb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '85% 80%', from: '#fac4ce88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '25% 25%', from: '#fff8f4cf', to: 'transparent', colorToPosition: '39.6%' },
                { position: '25% 25%', from: '#fff8f4a4', to: 'transparent', colorToPosition: '68.2%' },
                { position: '80% 15%', from: '#fcdbe8a1', to: 'transparent', colorToPosition: '32.4%' },
                { position: '80% 15%', from: '#fcdbe875', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
    buttercream: (builder) => {
        builder.meshGradient({
            background: '#fff6d7',
            layers: [
                { position: '15% 80%', from: '#ffe99cb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '15% 80%', from: '#ffe99c88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '70% 25%', from: '#fffceecf', to: 'transparent', colorToPosition: '39.6%' },
                { position: '70% 25%', from: '#fffceea4', to: 'transparent', colorToPosition: '68.2%' },
                { position: '95% 95%', from: '#ffe3c4a1', to: 'transparent', colorToPosition: '32.4%' },
                { position: '95% 95%', from: '#ffe3c475', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
    seafoam: (builder) => {
        builder.meshGradient({
            background: '#d5f6ef',
            layers: [
                { position: '15% 75%', from: '#9eecdcb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '15% 75%', from: '#9eecdc88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '70% 25%', from: '#f0fffbcf', to: 'transparent', colorToPosition: '39.6%' },
                { position: '70% 25%', from: '#f0fffba4', to: 'transparent', colorToPosition: '68.2%' },
                { position: '95% 95%', from: '#bde7f8a1', to: 'transparent', colorToPosition: '32.4%' },
                { position: '95% 95%', from: '#bde7f875', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
    apricot: (builder) => {
        builder.meshGradient({
            background: '#ffe2c7',
            layers: [
                { position: '15% 20%', from: '#ffc78eb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '15% 20%', from: '#ffc78e88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '75% 40%', from: '#fff3e4cf', to: 'transparent', colorToPosition: '36%' },
                { position: '75% 40%', from: '#fff3e4a4', to: 'transparent', colorToPosition: '62%' },
                { position: '90% 100%', from: '#ffaf9aa1', to: 'transparent', colorToPosition: '36%' },
                { position: '90% 100%', from: '#ffaf9a75', to: 'transparent', colorToPosition: '62%' },
            ],
        })
    },
    daydream: (builder) => {
        builder.meshGradient({
            background: '#eef0ff',
            layers: [
                { position: '10% 15%', from: '#c7d4ffb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '10% 15%', from: '#c7d4ff88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '90% 40%', from: '#ffd7edb6', to: 'transparent', colorToPosition: '36%' },
                { position: '90% 40%', from: '#ffd7ed88', to: 'transparent', colorToPosition: '62%' },
                { position: '30% 100%', from: '#d4ffefb6', to: 'transparent', colorToPosition: '36%' },
                { position: '30% 100%', from: '#d4ffef88', to: 'transparent', colorToPosition: '62%' },
            ],
        })
    },
    unicorn: (builder) => {
        builder.meshGradient({
            background: '#f7edff',
            layers: [
                { position: '10% 20%', from: '#ffc0efb6', to: 'transparent', colorToPosition: '36%' },
                { position: '10% 20%', from: '#ffc0ef88', to: 'transparent', colorToPosition: '62%' },
                { position: '90% 20%', from: '#bfe5ffb6', to: 'transparent', colorToPosition: '36%' },
                { position: '90% 20%', from: '#bfe5ff88', to: 'transparent', colorToPosition: '62%' },
                { position: '80% 100%', from: '#c2ffe8b6', to: 'transparent', colorToPosition: '36%' },
                { position: '80% 100%', from: '#c2ffe888', to: 'transparent', colorToPosition: '62%' },
                { position: '15% 100%', from: '#fff2bcb6', to: 'transparent', colorToPosition: '32.4%' },
                { position: '15% 100%', from: '#fff2bc88', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
    'fairy-floss': (builder) => {
        builder.meshGradient({
            background: '#ffe5f8',
            layers: [
                { position: '20% 85%', from: '#e4c7ffb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '20% 85%', from: '#e4c7ff88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '85% 15%', from: '#c4f1ffb6', to: 'transparent', colorToPosition: '36%' },
                { position: '85% 15%', from: '#c4f1ff88', to: 'transparent', colorToPosition: '62%' },
                { position: '50% 45%', from: '#ffffffb6', to: 'transparent', colorToPosition: '28.8%' },
                { position: '50% 45%', from: '#ffffff88', to: 'transparent', colorToPosition: '49.6%' },
            ],
        })
    },
    bubblegum: (builder) => {
        builder.meshGradient({
            background: '#ffb4da',
            layers: [
                { position: '20% 20%', from: '#ffdeefb6', to: 'transparent', colorToPosition: '39.6%' },
                { position: '20% 20%', from: '#ffdeef88', to: 'transparent', colorToPosition: '68.2%' },
                { position: '85% 85%', from: '#ff83c4a1', to: 'transparent', colorToPosition: '39.6%' },
                { position: '85% 85%', from: '#ff83c475', to: 'transparent', colorToPosition: '68.2%' },
                { position: '90% 15%', from: '#cab6ff8f', to: 'transparent', colorToPosition: '32.4%' },
                { position: '90% 15%', from: '#cab6ff65', to: 'transparent', colorToPosition: '55.8%' },
            ],
        })
    },
    'ice-rake': (builder) => {
        builder
            .meshGradient({
                background: '#f3f8ff',
                layers: [
                    { position: '85% 10%', size: '60% 80%', from: '#7fb4ff', to: 'transparent' },
                    { position: '20% 100%', size: '60% 70%', from: '#c9b8ff', to: 'transparent' },
                ],
            })
            .lines({ color: '#ffffff', angle: '120deg', strokeWidth: '6px', spacing: '12px', opacity: 0.6 })
    },
    'peach-slats': (builder) => {
        builder
            .linearGradient({
                angle: '90deg',
                colors: [
                    { color: '#ffffff99', position: '0%' },
                    { color: '#ffffff00', position: '60%' },
                    { color: '#b0402a33', position: '100%' },
                ],
                backgroundSize: '44px 100%',
            })
            .meshGradient({
                background: '#ffd9c2',
                layers: [
                    { position: '15% 10%', size: '60% 80%', from: '#fff0d6', to: 'transparent' },
                    { position: '85% 30%', size: '55% 80%', from: '#ff9f8a', to: 'transparent' },
                    { position: '40% 110%', size: '70% 70%', from: '#ffb3d1', to: 'transparent' },
                ],
            })
            .lines({ color: '#ffffff', angle: '90deg', strokeWidth: '1px', spacing: '44px', opacity: 0.7 })
    },
    'mint-ripples': (builder) => {
        builder
            .meshGradient({
                background: '#e6fff5',
                layers: [
                    { position: '80% 15%', size: '65% 90%', from: '#4fe0b0', to: 'transparent' },
                    { position: '10% 100%', size: '65% 75%', from: '#8ad6ff', to: 'transparent' },
                ],
            })
            .waves({
                color: '#ffffff',
                angle: '-20deg',
                size: '340px',
                amplitude: '32px',
                spacing: '18px',
                strokeWidth: '9px',
                opacity: 0.6,
            })
    },
    'lavender-hills': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#faf6ff', position: '0%' },
                    { color: '#faf6ff', position: '60%' },
                    { color: '#d3bdf2', position: '60%' },
                    { color: '#a690da', position: '100%' },
                ],
            })
            .waves({
                color: '#faf6ff',
                size: '560px',
                amplitude: '26px',
                spacing: '400px',
                strokeWidth: '130px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#faf6ff',
                size: '420px',
                amplitude: '22px',
                spacing: '400px',
                strokeWidth: '200px',
                opacity: 0.5,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#faf6ff',
                size: '700px',
                amplitude: '30px',
                spacing: '400px',
                strokeWidth: '262px',
                opacity: 0.4,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#faf6ff',
                size: '500px',
                amplitude: '20px',
                spacing: '400px',
                strokeWidth: '334px',
                opacity: 0.3,
                backgroundSize: 'auto 100%',
            })
    },
    'lilac-waves': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#cdb5f5', position: '0%' },
                    { color: '#e3d3fb', position: '50%' },
                    { color: '#bfa6f0', position: '100%' },
                ],
            })
            .waves({
                color: '#f8f3ff',
                size: '620px',
                amplitude: '16px',
                spacing: '400px',
                strokeWidth: '190px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#f8f3ff',
                size: '460px',
                amplitude: '18px',
                spacing: '400px',
                strokeWidth: '250px',
                opacity: 0.55,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#f8f3ff',
                size: '780px',
                amplitude: '18px',
                spacing: '400px',
                strokeWidth: '310px',
                opacity: 0.4,
                backgroundSize: 'auto 100%',
            })
    },
    'peach-waves': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#ffc9a6', position: '0%' },
                    { color: '#ffd6cc', position: '50%' },
                    { color: '#ff9fb0', position: '100%' },
                ],
            })
            .waves({
                color: '#fff6ef',
                size: '560px',
                amplitude: '16px',
                spacing: '400px',
                strokeWidth: '200px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#fff6ef',
                size: '820px',
                amplitude: '20px',
                spacing: '400px',
                strokeWidth: '262px',
                opacity: 0.5,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#fff6ef',
                size: '480px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '326px',
                opacity: 0.35,
                backgroundSize: 'auto 100%',
            })
    },
    'sherbet-waves': (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#fff8ee', position: '0%' },
                    { color: '#fff8ee', position: '60%' },
                    { color: '#ffd08a', position: '60%' },
                    { color: '#ff9fae', position: '78%' },
                    { color: '#c79bea', position: '100%' },
                ],
            })
            .waves({
                color: '#fff8ee',
                size: '620px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '150px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#fff8ee',
                size: '460px',
                amplitude: '16px',
                spacing: '400px',
                strokeWidth: '214px',
                opacity: 0.55,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#fff8ee',
                size: '780px',
                amplitude: '18px',
                spacing: '400px',
                strokeWidth: '280px',
                opacity: 0.4,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#fff8ee',
                size: '540px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '340px',
                opacity: 0.3,
                backgroundSize: 'auto 100%',
            })
    },
    mermaid: (builder) => {
        builder
            .linearGradient({
                direction: 'to bottom',
                colors: [
                    { color: '#f5fffb', position: '60%' },
                    { color: '#f5fffb00', position: '60%' },
                ],
            })
            .linearGradient({ angle: '100deg', colors: ['#7fe0d2', '#8fc4f5', '#c3a6f2', '#f7a8cf'] })
            .waves({
                color: '#f5fffb',
                size: '260px',
                amplitude: '12px',
                spacing: '400px',
                strokeWidth: '160px',
                opacity: 1,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#f5fffb',
                size: '340px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '220px',
                opacity: 0.5,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#f5fffb',
                size: '220px',
                amplitude: '10px',
                spacing: '400px',
                strokeWidth: '284px',
                opacity: 0.4,
                backgroundSize: 'auto 100%',
            })
            .waves({
                color: '#f5fffb',
                size: '300px',
                amplitude: '12px',
                spacing: '400px',
                strokeWidth: '344px',
                opacity: 0.3,
                backgroundSize: 'auto 100%',
            })
    },
    'mint-coast': (builder) => {
        builder
            .linearGradient({
                direction: 'to right',
                colors: [
                    { color: '#f2fdf8', position: '60%' },
                    { color: '#a4ead0', position: '60%' },
                    { color: '#5fc9ae', position: '100%' },
                ],
            })
            .waves({
                color: '#f2fdf8',
                angle: '90deg',
                size: '300px',
                amplitude: '12px',
                spacing: '400px',
                strokeWidth: '190px',
                opacity: 1,
                backgroundSize: '100% auto',
            })
            .waves({
                color: '#f2fdf8',
                angle: '90deg',
                size: '240px',
                amplitude: '12px',
                spacing: '400px',
                strokeWidth: '244px',
                opacity: 0.55,
                backgroundSize: '100% auto',
            })
            .waves({
                color: '#f2fdf8',
                angle: '90deg',
                size: '360px',
                amplitude: '14px',
                spacing: '400px',
                strokeWidth: '296px',
                opacity: 0.4,
                backgroundSize: '100% auto',
            })
            .waves({
                color: '#f2fdf8',
                angle: '90deg',
                size: '280px',
                amplitude: '12px',
                spacing: '400px',
                strokeWidth: '346px',
                opacity: 0.3,
                backgroundSize: '100% auto',
            })
    },
    'rose-coast': (builder) => {
        builder
            .linearGradient({
                direction: 'to right',
                colors: [
                    { color: '#fff5f6', position: '60%' },
                    { color: '#ffc4cf', position: '60%' },
                    { color: '#f590aa', position: '100%' },
                ],
            })
            .waves({
                color: '#fff5f6',
                angle: '90deg',
                size: '420px',
                amplitude: '18px',
                spacing: '400px',
                strokeWidth: '220px',
                opacity: 1,
                backgroundSize: '100% auto',
            })
            .waves({
                color: '#fff5f6',
                angle: '90deg',
                size: '320px',
                amplitude: '16px',
                spacing: '400px',
                strokeWidth: '286px',
                opacity: 0.5,
                backgroundSize: '100% auto',
            })
    },
    'sky-waves': (builder) => {
        builder
            .linearGradient({ direction: 'to bottom', from: '#d9efff', to: '#a9d6f7' })
            .waves({ color: '#ffffff', size: '320px', amplitude: '20px', spacing: '90px', strokeWidth: '46px', opacity: 0.28 })
            .waves({ color: '#ffffff', size: '320px', amplitude: '20px', spacing: '90px', strokeWidth: '20px', opacity: 0.3 })
    },
    'butter-waves': (builder) => {
        builder.linearGradient({ angle: '160deg', from: '#fff6d6', to: '#ffe3a1' }).waves({
            color: '#ffffff',
            angle: '-14deg',
            size: '420px',
            amplitude: '30px',
            spacing: '120px',
            strokeWidth: '60px',
            opacity: 0.4,
        })
    },
    'rose-silk': (builder) => {
        builder
            .linearGradient({ angle: '200deg', from: '#ffe9ef', to: '#ffc2d3' })
            .waves({
                color: '#ffffff',
                angle: '24deg',
                size: '520px',
                amplitude: '40px',
                spacing: '150px',
                strokeWidth: '92px',
                opacity: 0.28,
            })
            .waves({
                color: '#ffffff',
                angle: '24deg',
                size: '520px',
                amplitude: '40px',
                spacing: '150px',
                strokeWidth: '44px',
                opacity: 0.32,
            })
    },
    'aqua-silk': (builder) => {
        builder
            .linearGradient({ angle: '150deg', from: '#e2fbf6', to: '#a5e3e6' })
            .waves({
                color: '#ffffff',
                angle: '-32deg',
                size: '460px',
                amplitude: '34px',
                spacing: '110px',
                strokeWidth: '66px',
                opacity: 0.28,
            })
            .waves({
                color: '#ffffff',
                angle: '-32deg',
                size: '460px',
                amplitude: '34px',
                spacing: '110px',
                strokeWidth: '26px',
                opacity: 0.34,
            })
    },
    'cabana-stripes': (builder) => {
        builder
            .linearGradient({ direction: 'to bottom', from: '#fffaf5', to: '#fff3ea' })
            .lines({ color: '#ffcfc4', angle: '90deg', spacing: '64px', strokeWidth: '32px', opacity: 0.6 })
    },
    'sailor-stripes': (builder) => {
        builder
            .linearGradient({ direction: 'to bottom', from: '#fbfdff', to: '#eef6fd' })
            .lines({ color: '#a9cdea', angle: '0deg', spacing: '44px', strokeWidth: '14px', opacity: 0.45 })
    },
    'sugar-stripes': (builder) => {
        builder
            .linearGradient({ angle: '135deg', colors: ['#ffe3ec', '#f1e6ff', '#dff1ff'] })
            .lines({ color: '#ffffff', angle: '45deg', spacing: '40px', strokeWidth: '20px', opacity: 0.5 })
    },
    seashell: (builder) => {
        builder
            .meshGradient({
                background: '#fdeee6',
                layers: [
                    { position: '15% 10%', size: '70% 80%', from: '#fffaf3', to: 'transparent' },
                    { position: '90% 25%', size: '60% 80%', from: '#fbd0d0', to: 'transparent' },
                    { position: '50% 110%', size: '85% 65%', from: '#e3d6f5', to: 'transparent' },
                ],
            })
            .grain({ intensity: 0.6 })
    },
    'sea-glass': (builder) => {
        builder
            .meshGradient({
                background: '#dcf3ea',
                layers: [
                    { position: '0% 0%', size: '75% 85%', from: '#f6fdf6', to: 'transparent' },
                    { position: '100% 15%', size: '60% 90%', from: '#a9e2d2', to: 'transparent' },
                    { position: '35% 110%', size: '85% 70%', from: '#a8d8e8', to: 'transparent' },
                ],
            })
            .grain({ intensity: 0.6 })
    },
}
