import { BentoItem, Chain, ChainStep } from '@/src/models/home.ts'

const abyssSteps: ChainStep[] = [
    {
        title: 'Break the surface',
        description: 'Daylight, seen from under the water.',
        label: '.radialGradient({ … })',
        code: ".radialGradient({ from: '#d4fff4', to: 'transparent', position: '30% -10%', colorToPosition: '55%' })",
        apply: (builder) => builder.radialGradient({ from: '#d4fff4', to: 'transparent', position: '30% -10%', colorToPosition: '55%' }),
    },
    {
        title: 'Sink into the blue',
        description: 'The deeper you go, the darker it gets.',
        label: '.linearGradient({ … })',
        code: ".linearGradient({ from: '#0f9bb0', to: '#021526', angle: '180deg' })",
        apply: (builder) => builder.linearGradient({ from: '#0f9bb0', to: '#021526', angle: '180deg' }),
    },
    {
        title: 'Send down the sunbeams',
        description: 'Rays with their center above the frame become shafts of light.',
        label: '.rays({ … })',
        code: ".rays({ color: '#d6fff6', count: 44, position: '30% -35%', opacity: 0.13 })",
        apply: (builder) => builder.rays({ color: '#d6fff6', count: 44, position: '30% -35%', opacity: 0.13 }),
    },
    {
        title: 'Blow some bubbles',
        description: 'It is the stars pattern, just with bigger stars.',
        label: '.stars({ … })',
        code: ".stars({ color: '#ffffff', size: '120px', count: 11, seed: 7, strokeWidth: '2.6px', opacity: 0.6 })",
        apply: (builder) => builder.stars({ color: '#ffffff', size: '120px', count: 11, seed: 7, strokeWidth: '2.6px', opacity: 0.6 }),
    },
    {
        title: 'Follow the current',
        description: 'The bubbles wander off, the light stays.',
        label: '.drift({ … })',
        code: ".drift({ duration: '14s', target: 'patterns' })",
        apply: (builder) => builder.drift({ duration: '14s', target: 'patterns' }),
    },
]

const valleySteps: ChainStep[] = [
    {
        title: 'Raise a hill',
        description: 'A big ellipse with a sharp edge, half out of the frame.',
        label: '.radialGradient({ … })',
        code: ".radialGradient({ from: '#2c2a5e', to: 'transparent', shape: 'ellipse', size: '85% 48%', position: '12% 112%', colorFromPosition: '99%' })",
        apply: (builder) =>
            builder.radialGradient({
                from: '#2c2a5e',
                to: 'transparent',
                shape: 'ellipse',
                size: '85% 48%',
                position: '12% 112%',
                colorFromPosition: '99%',
            }),
    },
    {
        title: 'Put one behind it',
        description: 'Same trick, lighter color. What comes later sits further back.',
        label: '.radialGradient({ … })',
        code: ".radialGradient({ from: '#5b54a6', to: 'transparent', shape: 'ellipse', size: '80% 52%', position: '96% 108%', colorFromPosition: '99%' })",
        apply: (builder) =>
            builder.radialGradient({
                from: '#5b54a6',
                to: 'transparent',
                shape: 'ellipse',
                size: '80% 52%',
                position: '96% 108%',
                colorFromPosition: '99%',
            }),
    },
    {
        title: 'Go further away',
        description: 'The paler the hill, the more distant it looks.',
        label: '.radialGradient({ … })',
        code: ".radialGradient({ from: '#a493dc', to: 'transparent', shape: 'ellipse', size: '62% 58%', position: '46% 104%', colorFromPosition: '99%' })",
        apply: (builder) =>
            builder.radialGradient({
                from: '#a493dc',
                to: 'transparent',
                shape: 'ellipse',
                size: '62% 58%',
                position: '46% 104%',
                colorFromPosition: '99%',
            }),
    },
    {
        title: 'Let the sun rise',
        description: 'A small, crisp disc peeking out from the last hill.',
        label: '.radialGradient({ … })',
        code: ".radialGradient({ from: '#fffaf0', to: 'transparent', position: '66% 36%', colorFromPosition: '13%', colorToPosition: '13.8%' })",
        apply: (builder) =>
            builder.radialGradient({
                from: '#fffaf0',
                to: 'transparent',
                position: '66% 36%',
                colorFromPosition: '13%',
                colorToPosition: '13.8%',
            }),
    },
    {
        title: 'Paint the morning',
        description: 'Pink fading into cream, behind everything else.',
        label: '.linearGradient({ … })',
        code: ".linearGradient({ from: '#ff9fb5', to: '#ffe6cf', angle: '180deg' })",
        apply: (builder) => builder.linearGradient({ from: '#ff9fb5', to: '#ffe6cf', angle: '180deg' }),
    },
]

const retroSteps: ChainStep[] = [
    {
        title: 'Raise the sun',
        description: 'Two stops almost touching turn a glow into a disc.',
        label: '.radialGradient({ … })',
        code: ".radialGradient({ from: '#ffd66b', to: 'transparent', position: '50% 58%', colorFromPosition: '40%', colorToPosition: '41%' })",
        apply: (builder) =>
            builder.radialGradient({
                from: '#ffd66b',
                to: 'transparent',
                position: '50% 58%',
                colorFromPosition: '40%',
                colorToPosition: '41%',
            }),
    },
    {
        title: 'Color the dusk',
        description: 'Purple at the top, coral where the sky ends.',
        label: '.linearGradient({ … })',
        code: ".linearGradient({ from: '#4a1a6b', to: '#ff7d5c', angle: '180deg' })",
        apply: (builder) => builder.linearGradient({ from: '#4a1a6b', to: '#ff7d5c', angle: '180deg' }),
    },
    {
        title: 'Slice it with lines',
        description: 'Thick, even stripes cross the whole scene.',
        label: '.lines({ … })',
        code: ".lines({ color: '#4a1a6b', angle: '180deg', spacing: '13px', strokeWidth: '5px', opacity: 0.55 })",
        apply: (builder) => builder.lines({ color: '#4a1a6b', angle: '180deg', spacing: '13px', strokeWidth: '5px', opacity: 0.55 }),
    },
    {
        title: 'Print it on paper',
        description: 'A bit of grain makes it look like an old poster.',
        label: '.grain({ … })',
        code: '.grain({ intensity: 1.5 })',
        apply: (builder) => builder.grain({ intensity: 1.5 }),
    },
    {
        title: 'Let the stripes slide',
        description: 'Only the lines move, the sun stays where it is.',
        label: '.drift({ … })',
        code: ".drift({ duration: '20s', target: 'patterns' })",
        apply: (builder) => builder.drift({ duration: '20s', target: 'patterns' }),
    },
]

const planetSteps: ChainStep[] = [
    {
        title: 'Draw the horizon',
        description: 'A dark planet, and a slightly bigger white one behind it.',
        label: '.radialGradient() × 2',
        code: [
            ".radialGradient({ from: '#050713', to: 'transparent', shape: 'ellipse', size: '95% 92%', position: '50% 142%', colorFromPosition: '99%' })",
            ".radialGradient({ from: '#f2f8ff', to: 'transparent', shape: 'ellipse', size: '95.8% 93.6%', position: '50% 142%', colorFromPosition: '99%' })",
        ].join('\n'),
        apply: (builder) =>
            builder
                .radialGradient({
                    from: '#050713',
                    to: 'transparent',
                    shape: 'ellipse',
                    size: '95% 92%',
                    position: '50% 142%',
                    colorFromPosition: '99%',
                })
                .radialGradient({
                    from: '#f2f8ff',
                    to: 'transparent',
                    shape: 'ellipse',
                    size: '95.8% 93.6%',
                    position: '50% 142%',
                    colorFromPosition: '99%',
                }),
    },
    {
        title: 'Break the dawn',
        description: 'The sun is right there, just below the edge.',
        label: '.radialGradient({ … })',
        code: ".radialGradient({ from: '#e6f0ff', to: 'transparent', shape: 'ellipse', size: '34% 20%', position: '50% 50%' })",
        apply: (builder) =>
            builder.radialGradient({ from: '#e6f0ff', to: 'transparent', shape: 'ellipse', size: '34% 20%', position: '50% 50%' }),
    },
    {
        title: 'Add some air',
        description: 'A thin blue atmosphere follows the curve.',
        label: '.radialGradient({ … })',
        code: ".radialGradient({ from: '#5b93ff', to: 'transparent', shape: 'ellipse', size: '108% 112%', position: '50% 142%', colorFromPosition: '80%' })",
        apply: (builder) =>
            builder.radialGradient({
                from: '#5b93ff',
                to: 'transparent',
                shape: 'ellipse',
                size: '108% 112%',
                position: '50% 142%',
                colorFromPosition: '80%',
            }),
    },
    {
        title: 'Let it spread',
        description: 'A wider, deeper blue fades out into space.',
        label: '.radialGradient({ … })',
        code: ".radialGradient({ from: '#2b3fd0', to: 'transparent', shape: 'ellipse', size: '140% 165%', position: '50% 142%', colorFromPosition: '45%' })",
        apply: (builder) =>
            builder.radialGradient({
                from: '#2b3fd0',
                to: 'transparent',
                shape: 'ellipse',
                size: '140% 165%',
                position: '50% 142%',
                colorFromPosition: '45%',
            }),
    },
    {
        title: 'Switch off the sky',
        description: 'Almost black, so the light does all the work.',
        label: '.linearGradient({ … })',
        code: ".linearGradient({ from: '#03040a', to: '#0a0f2c', angle: '180deg' })",
        apply: (builder) => builder.linearGradient({ from: '#03040a', to: '#0a0f2c', angle: '180deg' }),
    },
]

const malachiteSteps: ChainStep[] = [
    {
        title: 'Find a vein of gold',
        description: 'One thin wave runs through the rock.',
        label: '.waves({ … })',
        code: ".waves({ color: '#ffe08a', angle: '-28deg', size: '150px', amplitude: '17px', spacing: '82px', strokeWidth: '2.5px', opacity: 1 })",
        apply: (builder) =>
            builder.waves({
                color: '#ffe08a',
                angle: '-28deg',
                size: '150px',
                amplitude: '17px',
                spacing: '82px',
                strokeWidth: '2.5px',
                opacity: 1,
            }),
    },
    {
        title: 'Grow the first band',
        description: 'Same wave, thicker: it sits right behind the gold.',
        label: '.waves({ … })',
        code: ".waves({ color: '#b4f5cf', angle: '-28deg', size: '150px', amplitude: '17px', spacing: '82px', strokeWidth: '11px', opacity: 1 })",
        apply: (builder) =>
            builder.waves({
                color: '#b4f5cf',
                angle: '-28deg',
                size: '150px',
                amplitude: '17px',
                spacing: '82px',
                strokeWidth: '11px',
                opacity: 1,
            }),
    },
    {
        title: 'Wait a million years',
        description: 'Another layer of stone, a deeper green.',
        label: '.waves({ … })',
        code: ".waves({ color: '#1fbf7a', angle: '-28deg', size: '150px', amplitude: '17px', spacing: '82px', strokeWidth: '28px', opacity: 1 })",
        apply: (builder) =>
            builder.waves({
                color: '#1fbf7a',
                angle: '-28deg',
                size: '150px',
                amplitude: '17px',
                spacing: '82px',
                strokeWidth: '28px',
                opacity: 1,
            }),
    },
    {
        title: 'And a million more',
        description: 'The bands keep growing outwards.',
        label: '.waves({ … })',
        code: ".waves({ color: '#067a4d', angle: '-28deg', size: '150px', amplitude: '17px', spacing: '82px', strokeWidth: '52px', opacity: 1 })",
        apply: (builder) =>
            builder.waves({
                color: '#067a4d',
                angle: '-28deg',
                size: '150px',
                amplitude: '17px',
                spacing: '82px',
                strokeWidth: '52px',
                opacity: 1,
            }),
    },
    {
        title: 'Cut and polish',
        description: 'Dark rock below, a touch of grain on top.',
        label: '.linearGradient().grain()',
        code: [".linearGradient({ from: '#04553a', to: '#021f15', angle: '160deg' })", '.grain({ intensity: 1.4 })'].join('\n'),
        apply: (builder) => builder.linearGradient({ from: '#04553a', to: '#021f15', angle: '160deg' }).grain({ intensity: 1.4 }),
    },
]

const tideSteps: ChainStep[] = [
    {
        title: 'Start with the sand',
        description: 'A beach seen from above, curving across the corner.',
        label: '.radialGradient({ … })',
        code: ".radialGradient({ from: '#fbe3b8', to: 'transparent', shape: 'ellipse', size: '70% 64%', position: '20% -10%', colorFromPosition: '99%', backgroundSize: '100% 100%' })",
        apply: (builder) =>
            builder.radialGradient({
                from: '#fbe3b8',
                to: 'transparent',
                shape: 'ellipse',
                size: '70% 64%',
                position: '20% -10%',
                colorFromPosition: '99%',
                backgroundSize: '100% 100%',
            }),
    },
    {
        title: 'Leave a wave on it',
        description: 'Wet sand first, then a thin line of foam around it.',
        label: '.radialGradient() × 2',
        code: [
            ".radialGradient({ from: '#e8c78f', to: 'transparent', shape: 'ellipse', size: '77% 72%', position: '20% -10%', colorFromPosition: '99%', backgroundSize: '100% 120%' })",
            ".radialGradient({ from: '#ffffff', to: 'transparent', shape: 'ellipse', size: '80% 76%', position: '20% -10%', colorFromPosition: '99%', backgroundSize: '100% 120%' })",
        ].join('\n'),
        apply: (builder) =>
            builder
                .radialGradient({
                    from: '#e8c78f',
                    to: 'transparent',
                    shape: 'ellipse',
                    size: '77% 72%',
                    position: '20% -10%',
                    colorFromPosition: '99%',
                    backgroundSize: '100% 120%',
                })
                .radialGradient({
                    from: '#ffffff',
                    to: 'transparent',
                    shape: 'ellipse',
                    size: '80% 76%',
                    position: '20% -10%',
                    colorFromPosition: '99%',
                    backgroundSize: '100% 120%',
                }),
    },
    {
        title: 'Fill the shallows',
        description: 'Clear, pale water close to the shore.',
        label: '.radialGradient({ … })',
        code: ".radialGradient({ from: '#a4efe0', to: 'transparent', shape: 'ellipse', size: '92% 84%', position: '20% -10%', colorFromPosition: '88%', backgroundSize: '100% 130%' })",
        apply: (builder) =>
            builder.radialGradient({
                from: '#a4efe0',
                to: 'transparent',
                shape: 'ellipse',
                size: '92% 84%',
                position: '20% -10%',
                colorFromPosition: '88%',
                backgroundSize: '100% 130%',
            }),
    },
    {
        title: 'Dive into the deep',
        description: 'Turquoise that turns blue away from the beach.',
        label: '.linearGradient({ … })',
        code: ".linearGradient({ from: '#4fd0cb', to: '#0e7fae', angle: '150deg', backgroundSize: '100% 100%' })",
        apply: (builder) => builder.linearGradient({ from: '#4fd0cb', to: '#0e7fae', angle: '150deg', backgroundSize: '100% 100%' }),
    },
    {
        title: 'Move the tide',
        description: 'The water comes and goes, the dry sand never moves.',
        label: '.drift({ … })',
        code: ".drift({ duration: '10s' })",
        apply: (builder) => builder.drift({ duration: '10s' }),
    },
]

const canyonSteps: ChainStep[] = [
    {
        title: 'Look up',
        description: 'From the bottom of a canyon, the sky is just a ribbon.',
        label: '.waves({ … })',
        code: ".waves({ color: '#8edcff', angle: '66deg', size: '220px', amplitude: '18px', spacing: '150px', strokeWidth: '16px', opacity: 1 })",
        apply: (builder) =>
            builder.waves({
                color: '#8edcff',
                angle: '66deg',
                size: '220px',
                amplitude: '18px',
                spacing: '150px',
                strokeWidth: '16px',
                opacity: 1,
            }),
    },
    {
        title: 'Catch the sun',
        description: 'The same wave, a bit thicker: only the rim is lit.',
        label: '.waves({ … })',
        code: ".waves({ color: '#ffe6b8', angle: '66deg', size: '220px', amplitude: '18px', spacing: '150px', strokeWidth: '34px', opacity: 1 })",
        apply: (builder) =>
            builder.waves({
                color: '#ffe6b8',
                angle: '66deg',
                size: '220px',
                amplitude: '18px',
                spacing: '150px',
                strokeWidth: '34px',
                opacity: 1,
            }),
    },
    {
        title: 'Carve the rock',
        description: 'Warm orange, where the light still gets in.',
        label: '.waves({ … })',
        code: ".waves({ color: '#ff9f52', angle: '66deg', size: '220px', amplitude: '18px', spacing: '150px', strokeWidth: '62px', opacity: 1 })",
        apply: (builder) =>
            builder.waves({
                color: '#ff9f52',
                angle: '66deg',
                size: '220px',
                amplitude: '18px',
                spacing: '150px',
                strokeWidth: '62px',
                opacity: 1,
            }),
    },
    {
        title: 'Go deeper',
        description: 'Every layer is wider and darker than the one before.',
        label: '.waves({ … })',
        code: ".waves({ color: '#d4512f', angle: '66deg', size: '220px', amplitude: '18px', spacing: '150px', strokeWidth: '98px', opacity: 1 })",
        apply: (builder) =>
            builder.waves({
                color: '#d4512f',
                angle: '66deg',
                size: '220px',
                amplitude: '18px',
                spacing: '150px',
                strokeWidth: '98px',
                opacity: 1,
            }),
    },
    {
        title: 'Reach the shadows',
        description: 'Down here, the light never arrives.',
        label: '.linearGradient({ … })',
        code: ".linearGradient({ from: '#8a2430', to: '#3a0f22', angle: '180deg' })",
        apply: (builder) => builder.linearGradient({ from: '#8a2430', to: '#3a0f22', angle: '180deg' }),
    },
]

const firefliesSteps: ChainStep[] = [
    {
        title: 'Lay out the hills',
        description: 'Two dark ellipses, one in front of the other.',
        label: '.radialGradient() × 2',
        code: [
            ".radialGradient({ from: '#07261b', to: 'transparent', shape: 'ellipse', size: '85% 44%', position: '14% 110%', colorFromPosition: '99%' })",
            ".radialGradient({ from: '#144d39', to: 'transparent', shape: 'ellipse', size: '85% 50%', position: '94% 108%', colorFromPosition: '99%' })",
        ].join('\n'),
        apply: (builder) =>
            builder
                .radialGradient({
                    from: '#07261b',
                    to: 'transparent',
                    shape: 'ellipse',
                    size: '85% 44%',
                    position: '14% 110%',
                    colorFromPosition: '99%',
                })
                .radialGradient({
                    from: '#144d39',
                    to: 'transparent',
                    shape: 'ellipse',
                    size: '85% 50%',
                    position: '94% 108%',
                    colorFromPosition: '99%',
                }),
    },
    {
        title: 'Hang the moon',
        description: 'A pale disc, sitting low over the grass.',
        label: '.radialGradient({ … })',
        code: ".radialGradient({ from: '#fbffd9', to: 'transparent', position: '62% 38%', colorFromPosition: '12%', colorToPosition: '12.8%' })",
        apply: (builder) =>
            builder.radialGradient({
                from: '#fbffd9',
                to: 'transparent',
                position: '62% 38%',
                colorFromPosition: '12%',
                colorToPosition: '12.8%',
            }),
    },
    {
        title: 'Let it glow',
        description: 'A soft green light spreads all around it.',
        label: '.radialGradient({ … })',
        code: ".radialGradient({ from: '#b9e07a', to: 'transparent', position: '62% 38%', colorToPosition: '62%' })",
        apply: (builder) => builder.radialGradient({ from: '#b9e07a', to: 'transparent', position: '62% 38%', colorToPosition: '62%' }),
    },
    {
        title: 'Bring the night',
        description: 'A deep green sky, darker at the top.',
        label: '.linearGradient({ … })',
        code: ".linearGradient({ from: '#0a3b38', to: '#2f7a5c', angle: '180deg' })",
        apply: (builder) => builder.linearGradient({ from: '#0a3b38', to: '#2f7a5c', angle: '180deg' }),
    },
    {
        title: 'Wake the fireflies',
        description: 'Yellow stars, set free to wander over the hills.',
        label: '.stars().drift()',
        code: [
            ".stars({ color: '#fff27a', size: '115px', count: 9, seed: 2912, strokeWidth: '4.5px', opacity: 0.95 })",
            ".drift({ duration: '12s', target: 'patterns' })",
        ].join('\n'),
        apply: (builder) =>
            builder
                .stars({ color: '#fff27a', size: '115px', count: 9, seed: 2912, strokeWidth: '4.5px', opacity: 0.95 })
                .drift({ duration: '12s', target: 'patterns' }),
    },
]

const frostSteps: ChainStep[] = [
    {
        title: 'Let some light in',
        description: 'A soft white glow in the top left corner.',
        label: '.radialGradient({ … })',
        code: ".radialGradient({ from: '#ffffff', to: 'transparent', position: '0% 0%', colorToPosition: '60%' })",
        apply: (builder) => builder.radialGradient({ from: '#ffffff', to: 'transparent', position: '0% 0%', colorToPosition: '60%' }),
    },
    {
        title: 'Pour in the blue',
        description: 'One linear gradient, from deep blue to almost white.',
        label: '.linearGradient({ … })',
        code: ".linearGradient({ from: '#0f62d6', to: '#dcedff', angle: '-45deg' })",
        apply: (builder) => builder.linearGradient({ from: '#0f62d6', to: '#dcedff', angle: '-45deg' }),
    },
    {
        title: 'Print the dots',
        description: 'Small, white and see-through, just enough to notice.',
        label: '.dots({ … })',
        code: ".dots({ color: '#ffffff', size: '14px', opacity: 0.35 })",
        apply: (builder) => builder.dots({ color: '#ffffff', size: '14px', opacity: 0.35 }),
    },
    {
        title: 'Bring in the grain',
        description: 'Noise gives the flat color a rough, paper-like feel.',
        label: '.noise({ … })',
        code: '.noise({ opacity: 0.5 })',
        apply: (builder) => builder.noise({ opacity: 0.5 }),
    },
    {
        title: 'Frost the edges',
        description: 'A white inner glow, like ice around a window.',
        label: '.glow({ … })',
        code: ".glow({ type: 'inner', color: '#ffffff', amount: '20px' })",
        apply: (builder) => builder.glow({ type: 'inner', color: '#ffffff', amount: '20px' }),
    },
]

const lavenderSteps: ChainStep[] = [
    {
        title: 'Warm up a corner',
        description: 'A touch of pink, coming up from the bottom left.',
        label: '.radialGradient({ … })',
        code: ".radialGradient({ from: '#ff9fd6', to: 'transparent', position: '0% 100%', colorToPosition: '60%' })",
        apply: (builder) => builder.radialGradient({ from: '#ff9fd6', to: 'transparent', position: '0% 100%', colorToPosition: '60%' }),
    },
    {
        title: 'Fade the violet',
        description: 'One linear gradient, from violet to almost white.',
        label: '.linearGradient({ … })',
        code: ".linearGradient({ from: '#5a48ff', to: '#f3efff', angle: '-45deg' })",
        apply: (builder) => builder.linearGradient({ from: '#5a48ff', to: '#f3efff', angle: '-45deg' }),
    },
    {
        title: 'Draw fine lines',
        description: 'Thin white lines, running across the gradient.',
        label: '.lines({ … })',
        code: ".lines({ color: '#ffffff', angle: '-45deg', spacing: '12px', opacity: 0.3 })",
        apply: (builder) => builder.lines({ color: '#ffffff', angle: '-45deg', spacing: '12px', opacity: 0.3 }),
    },
    {
        title: 'Bring in the grain',
        description: 'Noise breaks up the smooth color, like a printed page.',
        label: '.noise({ … })',
        code: '.noise({ opacity: 0.45 })',
        apply: (builder) => builder.noise({ opacity: 0.45 }),
    },
    {
        title: 'Deepen the edges',
        description: 'A violet vignette pulls the light to the center.',
        label: '.vignette({ … })',
        code: ".vignette({ color: '#5a45f0', intensity: 0.35, spread: 0.4 })",
        apply: (builder) => builder.vignette({ color: '#5a45f0', intensity: 0.35, spread: 0.4 }),
    },
]

export const chains: Chain[] = [
    { id: 'abyss', name: 'Abyss', steps: abyssSteps },
    { id: 'valley', name: 'Valley', steps: valleySteps },
    { id: 'retro', name: 'Retro', steps: retroSteps },
    { id: 'planet', name: 'Planet', steps: planetSteps },
    { id: 'malachite', name: 'Malachite', steps: malachiteSteps },
    { id: 'tide', name: 'Tide', steps: tideSteps },
    { id: 'canyon', name: 'Canyon', steps: canyonSteps },
    { id: 'fireflies', name: 'Fireflies', steps: firefliesSteps },
    { id: 'frost', name: 'Frost', steps: frostSteps },
    { id: 'lavender', name: 'Lavender', steps: lavenderSteps },
]

export const bentoPresets: BentoItem[] = [
    { name: 'planet-rise', category: 'Space', size: 'large' },
    { name: 'halo', category: 'Neon', size: 'small' },
    { name: 'butter-waves', category: 'Pastel', size: 'small' },
    { name: 'silk-lines', category: 'Luxury', size: 'small' },
    { name: 'ocean-lines', category: 'Motion', size: 'small' },
    { name: 'shoreline', category: 'Nature', size: 'wide' },
    { name: 'night-blinds', category: 'Moods', size: 'small' },
    { name: 'groovy', category: 'Textures', size: 'small' },
]
