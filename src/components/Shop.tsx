'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { FadeIn } from './motion/FadeIn'
import { Section } from './layout/Section'
import { buttonClasses } from './ui/buttonStyles'
import { SunMark } from '@/components/ui/SunMark'

// Orders go through WhatsApp / email: no online checkout and no prices.
const WHATSAPP_NUMBER = '355682450851'
const EMAIL = 'info@kallmibukur.al'
const PHONE_DISPLAY = '+355 68 24 50 851'
const PHONE_HREF = 'tel:+355682450851'
const HARVEST = 2026

type ProductKey = '250' | '750' | '3l'

interface Product {
  key: ProductKey
  image: string
  /** Size shown on the card and sent in the WhatsApp message. */
  size: string
}

const products: Product[] = [
  { key: '250', size: '250 ml', image: '/images/shop/kallmi-oil-250ml.webp' },
  { key: '750', size: '750 ml', image: '/images/shop/kallmi-oil-750ml.webp' },
  { key: '3l', size: '3 L', image: '/images/shop/kallmi-oil-3l-tin.webp' },
]

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

function Ornament({ light = false }: { light?: boolean }) {
  const line = light ? 'via-[#C4A862]/50' : 'via-[#8B7355]/40'
  return (
    <div className="flex items-center justify-center gap-3" aria-hidden="true">
      <span className={`w-12 sm:w-16 h-px bg-gradient-to-r from-transparent ${line} to-transparent`} />
      <SunMark size={18} />
      <span className={`w-12 sm:w-16 h-px bg-gradient-to-r from-transparent ${line} to-transparent`} />
    </div>
  )
}

export default function Shop() {
  const t = useTranslations('Shop')

  return (
    <div className="min-h-screen bg-[var(--color-surface-primary)]">

      {/* Hero — LCP image, kept static */}
      <section className="relative min-h-[88vh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://storage.googleapis.com/kallmi/images/hand-harvested.webp"
            alt={t('heroImageAlt')}
            className="object-cover object-center"
            fill
            priority
            sizes="100vw"
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#8B7355]/20 via-transparent to-[#8B7355]/10" />
        </div>

        <div className="relative z-10 flex items-center justify-center min-h-[88vh] text-center text-white px-4 sm:px-6 pt-24 lg:pt-32 pb-16">
          <div className="max-w-3xl space-y-6 sm:space-y-8">
            <FadeIn animation="fade" delay={0.2} className="inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/kallmi-oil-white.svg" alt="Kallmi Oil" width={185} height={100} style={{ width: 'auto', height: '100px' }} className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]" />
            </FadeIn>
            <FadeIn animation="slide-up" delay={0.4}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extralight">
                {t('heroTitle')}
              </h1>
            </FadeIn>
            <FadeIn animation="fade" delay={0.6}>
              <Ornament light />
            </FadeIn>
            <FadeIn animation="slide-up" delay={0.7}>
              <p className="text-lg sm:text-xl font-sans font-light opacity-90 max-w-xl mx-auto">
                {t('heroSubtitle')}
              </p>
            </FadeIn>
            <FadeIn animation="fade" delay={0.9}>
              <a href="#collection" className={buttonClasses({ variant: 'primary-on-dark', size: 'md' })}>
                {t('heroCta')}
              </a>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Collection */}
      <Section id="collection" background="default" spacing="lg" className="scroll-mt-20">
        <FadeIn animation="fade" className="text-center max-w-2xl mx-auto mb-14 sm:mb-20 space-y-5">
          <p className="label-eyebrow text-[var(--color-brand-olive)]">{t('collectionOverline')}</p>
          <h2 className="text-heading">{t('collectionTitle')}</h2>
          <Ornament />
          <p className="text-body-lg">{t('collectionIntro', { year: HARVEST })}</p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-8 lg:gap-12">
          {products.map((product, index) => {
            const name = t(`product${product.key}Name`)
            return (
              <FadeIn key={product.key} animation="slide-up" delay={index * 0.12}>
                <article className="group flex flex-col h-full">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[2px] bg-[#8B7355]">
                    <Image
                      src={product.image}
                      alt={t('productImageAlt', { size: product.size })}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-col flex-1 pt-7 text-center">
                    <p className="label-eyebrow text-[var(--color-brand-gold-dark)]">{product.size}</p>
                    <h3 className="mt-3 text-2xl sm:text-[1.7rem] font-light text-[var(--color-text-primary)]">
                      {name}
                    </h3>
                    <p className="text-body mt-3 max-w-xs mx-auto">{t(`product${product.key}Desc`)}</p>

                    <p className="mt-5 text-[11px] font-sans font-medium uppercase tracking-[0.18em] text-[var(--color-text-tertiary)]">
                      {t('harvestLabel', { year: HARVEST })}
                      <span className="mx-2 text-[var(--color-brand-gold)]">·</span>
                      {t('coldPressed')}
                      <span className="mx-2 text-[var(--color-brand-gold)]">·</span>
                      {t(`product${product.key}Pack`)}
                    </p>

                    <div className="mt-auto pt-7">
                      <a
                        href={whatsappLink(t('whatsappMessage', { size: product.size }))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonClasses({ variant: 'outline', size: 'sm', className: 'w-full sm:w-auto' })}
                      >
                        {t('contactToOrder')}
                      </a>
                    </div>
                  </div>
                </article>
              </FadeIn>
            )
          })}
        </div>
      </Section>

      {/* The oil */}
      <Section background="secondary" spacing="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-center">
          <FadeIn animation="fade" className="lg:col-span-6">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2px] bg-[#8B7355]">
              <Image
                src="/images/shop/kallmi-oil-poured-top.webp"
                alt={t('oilImageAlt')}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </FadeIn>

          <FadeIn animation="slide-up" delay={0.15} className="lg:col-span-6">
            <p className="label-eyebrow text-[var(--color-brand-olive)]">{t('oilOverline')}</p>
            <h2 className="text-heading mt-4">{t('oilTitle')}</h2>
            <div className="divider-accent mt-6" />
            <p className="text-body-lg mt-6">{t('oilText')}</p>

            <dl className="mt-10 border-t border-[var(--color-border)]">
              {([
                ['specOrigin', 'specOriginValue'],
                ['specHarvest', null],
                ['specExtraction', 'specExtractionValue'],
                ['specCategory', 'specCategoryValue'],
              ] as const).map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 py-4 border-b border-[var(--color-border)]">
                  <dt className="label-eyebrow text-[var(--color-text-tertiary)]">{t(label)}</dt>
                  <dd className="text-right font-serif text-lg text-[var(--color-text-primary)]">
                    {value ? t(value) : HARVEST}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </Section>

      {/* How to order */}
      <Section background="inverse" spacing="lg">
        <FadeIn animation="fade" className="text-center max-w-2xl mx-auto space-y-6">
          <Ornament light />
          <p className="label-eyebrow text-[var(--color-brand-gold)]">{t('orderOverline')}</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[var(--color-text-on-dark)]">
            {t('orderTitle')}
          </h2>
          <p className="text-lg leading-relaxed text-[var(--color-text-on-dark-muted)]">{t('orderText')}</p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-4">
            <a
              href={whatsappLink(t('whatsappMessageGeneral'))}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: 'primary-on-dark', size: 'lg' })}
            >
              {t('orderWhatsapp')}
            </a>
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(t('emailSubject'))}`} className={buttonClasses({ variant: 'ghost-on-dark', size: 'lg' })}>
              {t('orderEmail')}
            </a>
          </div>

          <p className="pt-2 text-sm text-[var(--color-text-on-dark-muted)]">
            {t('orderCall')}{' '}
            <a href={PHONE_HREF} className="text-[var(--color-brand-gold)] hover:text-[var(--color-text-on-dark)] transition-colors duration-300">
              {PHONE_DISPLAY}
            </a>
          </p>
        </FadeIn>
      </Section>
    </div>
  )
}
