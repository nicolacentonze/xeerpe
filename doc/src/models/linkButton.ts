import { ReactNode } from 'react'

export interface LinkButtonProps {
    href: string
    variant?: 'primary' | 'secondary' | 'accent'
    size?: 'md' | 'sm'
    external?: boolean
    children: ReactNode
}
