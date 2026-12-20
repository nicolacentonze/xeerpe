import { ReactNode } from 'react'

export interface LinkButtonProps {
    href: string
    variant?: 'primary' | 'secondary' | 'accent'
    external?: boolean
    children: ReactNode
}
