import Image, { StaticImageData } from 'next/image'
import swiftIcon from '@assets/swiftXeerpeIcon.png'
import gleamIcon from '@assets/gleamXeerpeIcon.png'
import LinkButton from '@cmp/buttons/linkButton.tsx'
import classes from './ecosystem.module.css'

type EcosystemPackage = {
    platform: string
    name: string
    description: string
    author: { name: string; href: string }
    icon: StaticImageData
    links: { label: string; href: string }[]
}

const packages: EcosystemPackage[] = [
    {
        platform: 'Swift',
        name: 'xeerpe for SwiftUI',
        description: 'Metal shaders, reactive to tilt, touch and time. Native on every Apple platform.',
        author: { name: 'Daniele Scaratti', href: 'https://github.com/lupodevelop' },
        icon: swiftIcon,
        links: [
            { label: 'Website', href: 'https://lupodevelop.github.io/swift-xeerpe/' },
            { label: 'GitHub', href: 'https://github.com/lupodevelop/swift-xeerpe' },
        ],
    },
    {
        platform: 'Gleam',
        name: 'xeerpe for Gleam',
        description: 'A typed binding for the JavaScript target, with xeerpe bundled. Unknown presets are an Error, not an exception.',
        author: { name: 'Daniele Scaratti', href: 'https://github.com/lupodevelop' },
        icon: gleamIcon,
        links: [
            { label: 'Hex', href: 'https://hex.pm/packages/xeerpe' },
            { label: 'Docs', href: 'https://xeerpe.hexdocs.pm/' },
        ],
    },
]

const Ecosystem = () => (
    <div className={classes.grid}>
        {packages.map((pkg) => (
            <article key={pkg.name} className={classes.card}>
                <span className={classes.iconWrap} aria-hidden="true">
                    <Image className={classes.icon} src={pkg.icon} alt="" width={60} height={60} />
                </span>
                <div className={classes.body}>
                    <p className={classes.platform}>{pkg.platform}</p>
                    <h4 className={classes.name}>{pkg.name}</h4>
                    <p className={classes.description}>{pkg.description}</p>
                    <p className={classes.author}>
                        By{' '}
                        <a href={pkg.author.href} target="_blank" rel="noopener noreferrer">
                            {pkg.author.name}
                            <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                    </p>
                    <div className={classes.links}>
                        {pkg.links.map((link) => (
                            <LinkButton key={link.href} href={link.href} size="sm" external>
                                {link.label}
                            </LinkButton>
                        ))}
                    </div>
                </div>
            </article>
        ))}
    </div>
)

export default Ecosystem
