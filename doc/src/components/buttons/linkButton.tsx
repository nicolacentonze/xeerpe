import Link from 'next/link'
import classes from './button.module.css'
import { LinkButtonProps } from '@/src/models/linkButton.ts'

const LinkButton = ({ href, variant = 'primary', external = false, children }: LinkButtonProps) => {
    return (
        <Link
            href={href}
            className={`${classes.xeerpeButton} ${classes[variant]}`}
            {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        >
            {children}
            {external && <span className="sr-only"> (opens in a new tab)</span>}
        </Link>
    )
}

export default LinkButton
