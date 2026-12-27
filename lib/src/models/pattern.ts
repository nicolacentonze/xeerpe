export type PatternType = 'dots' | 'grid' | 'stars' | 'rays' | 'lines' | 'waves'

export interface PatterBaseOptions {
    color?: string
    background?: string
    size?: string
    opacity?: number
    strokeWidth?: string
    backgroundSize?: string
}

export interface DotsOptions extends PatterBaseOptions {
    color?: string
    background?: string
    size?: string
    spacing?: string
    style?: string
    opacity?: number
}

export interface GridOptions extends PatterBaseOptions {}

export interface StarsOptions extends PatterBaseOptions {
    count?: number
    seed?: number
}

export interface RaysOptions extends PatterBaseOptions {
    count?: number
    position?: string
    angle?: string
}

export interface LinesOptions extends PatterBaseOptions {
    angle?: string
    spacing?: string
}

export interface WavesOptions extends PatterBaseOptions {
    angle?: string
    spacing?: string
    amplitude?: string
}

export type PatternOptions = DotsOptions | GridOptions | StarsOptions | RaysOptions | LinesOptions | WavesOptions
