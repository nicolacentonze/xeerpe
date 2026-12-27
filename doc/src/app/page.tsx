import Image from 'next/image'
import xeerpeIcon from '@assets/xeerpeIconLarge.png'
import xeerpeLogo from '@assets/xeerpeLogo.png'
import classes from './page.module.css'
import LinkButton from '@cmp/buttons/linkButton.tsx'
import PlayIcon from '@cmp/icons/playIcon.tsx'
import ChainSteps from '@cmp/home/chainSteps/chainSteps.tsx'
import PresetBento from '@cmp/home/presetBento/presetBento.tsx'
import UiExamples from '@cmp/home/uiExamples/uiExamples.tsx'
import DotDivider from '@cmp/home/dotDivider/dotDivider.tsx'
import Ecosystem from '@cmp/home/ecosystem/ecosystem.tsx'
import { Builder, presetNames } from 'xeerpe'
import Link from 'next/link'
import { serializeJsonLd, websiteJsonLd } from '@/src/config/site.ts'

const Page = () => {
    const textStyle = new Builder().linearGradient({ from: '#57B241', to: '#CAD328' }).toTextStyle()

    const ctaBackground = new Builder()
        .radialGradient({ from: 'rgba(94,184,71,0.45)', to: 'transparent', position: '15% 0%', colorToPosition: '60%' })
        .radialGradient({
            from: 'rgba(202,211,40,0.25)',
            to: 'transparent',
            position: '90% 100%',
            colorToPosition: '55%',
        })
        .linearGradient({ from: '#0b1a12', to: '#030604', angle: '160deg' })
        .grid({ color: '#5EB847', size: '32px', opacity: 0.12 })
        .grain({ intensity: 1.2 })
        .toStyle()

    return (
        <main id="main-content" tabIndex={-1}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd()) }} />
            <div className={classes.mainContainer}>
                <section className={classes.hero}>
                    <div className={classes.logoStage}>
                        <div className={classes.logo} style={{ '--logo-mask': `url(${xeerpeIcon.src})` } as React.CSSProperties}>
                            <Image className={classes.logoImage} src={xeerpeIcon} alt="" priority />
                        </div>
                    </div>
                    <div className={classes.heroText}>
                        <p className={classes.slogan}>craft().chain().done()</p>
                        <h1 style={textStyle} className={classes.mainDescription}>
                            Style CSS backgrounds and text by chaining properties and effects
                        </h1>
                        <ul className={classes.traits}>
                            <li>Zero dependencies</li>
                            <li>Fully typed</li>
                            <li>Any framework</li>
                        </ul>
                        <div className={classes.actions}>
                            <LinkButton href={'/guide'}>Get Started →</LinkButton>
                            <LinkButton href={'/playground'} variant="accent">
                                <PlayIcon />
                                Play with xeerpe
                            </LinkButton>
                        </div>
                    </div>
                </section>

                <DotDivider />

                <section className={classes.section}>
                    <header className={classes.sectionHeader}>
                        <h2 className={classes.sectionTitle}>Build any CSS background, one method at a time</h2>
                        <p className={classes.sectionText}>
                            Describe it the way you would say it out loud. Each method adds a layer, and toStyle() turns the chain into a
                            style object.
                        </p>
                    </header>
                    <ChainSteps />
                </section>

                <DotDivider />

                <section className={classes.section}>
                    <header className={classes.sectionHeader}>
                        <h2 className={classes.sectionTitle}>Pick a preset, make it yours</h2>
                        <p className={classes.sectionText}>
                            Every preset is a regular Builder, so you can keep chaining effects, patterns and animations on top.
                        </p>
                    </header>
                    <PresetBento />
                    <div className={classes.sectionFooter}>
                        <LinkButton href={'/guide/presets-examples'}>See all {Object.keys(presetNames).length} presets →</LinkButton>
                    </div>
                </section>

                <DotDivider />

                <section className={classes.section}>
                    <header className={classes.sectionHeader}>
                        <h2 className={classes.sectionTitle}>Real interface pieces, no presets needed</h2>
                        <p className={classes.sectionText}>
                            Text, glass panels, buttons, avatars and loaders. The same chain works on any element.
                        </p>
                    </header>
                    <UiExamples />
                </section>

                <DotDivider />

                <section className={classes.section}>
                    <header className={classes.sectionHeader}>
                        <h2 className={classes.sectionTitle}>Chain it everywhere</h2>
                        <p className={classes.sectionText}>xeerpe for JS/TS, SwiftUI and Gleam. Same philosophy, native APIs.</p>
                    </header>
                    <div className={classes.family}>
                        <h3 className={classes.familyLabel}>The original</h3>
                        <div className={classes.cta} style={ctaBackground}>
                            <div className={classes.ctaLogoStage}>
                                <Image className={classes.ctaLogo} src={xeerpeLogo} alt="" aria-hidden="true" />
                            </div>
                            <div className={classes.ctaContent}>
                                <h3 className={classes.ctaTitle}>craft().chain().done()</h3>
                                <p className={classes.ctaText}>
                                    Zero dependencies, any framework.
                                    <br />
                                    Install it and write your first chain in a minute.
                                </p>
                                <p className={classes.ctaAuthor}>
                                    By{' '}
                                    <Link href="https://github.com/nicolacentonze" target="_blank" rel="noopener noreferrer">
                                        Nicola Centonze<span className="sr-only"> (opens in a new tab)</span>
                                    </Link>
                                </p>
                                <div className={classes.actions}>
                                    <LinkButton href={'/guide/usage'}>Read the usage guide</LinkButton>
                                    <LinkButton href={'/playground'} variant="accent">
                                        <PlayIcon />
                                        Play with xeerpe
                                    </LinkButton>
                                </div>
                            </div>
                            <div className={classes.joke}>Yes, this background is made with xeerpe too :)</div>
                        </div>
                        <h3 className={`${classes.familyLabel} ${classes.familyLabelSpaced}`}>The family</h3>
                        <Ecosystem />
                    </div>
                </section>

                <div className={classes.creditsSection}>
                    Released under the MIT License – © 2026{' '}
                    <Link
                        href="https://www.linkedin.com/in/nicolacentonze"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={classes.creditsLink}
                    >
                        Nicola Centonze<span className="sr-only"> (opens in a new tab)</span>
                    </Link>
                    {' · '}
                    <Link href="/privacy" className={classes.creditsLink}>
                        Privacy
                    </Link>
                </div>
            </div>
        </main>
    )
}

export default Page
