/** Screens taller than this get the portrait cut of the video. */
const TALL = '(max-aspect-ratio: 3/4)'
const MOTION_OK = '(prefers-reduced-motion: no-preference)'

/**
 * A word of the headline, revealed by sliding out from behind its own clip.
 * The mask is a separate element from the moving text so the letters look
 * uncovered rather than flown in. Animation timing lives in globals.css.
 */
function Word({
  children,
  delay,
  className = '',
}: {
  children: string
  /** Seconds, staggered across the headline. */
  delay: number
  className?: string
}) {
  return (
    <span className={`hero-mask ${className}`}>
      <span style={{ animationDelay: `${delay}s` }}>{children}</span>
    </span>
  )
}

/**
 * The beach, playing silently on a loop behind the headline.
 *
 * The still underneath is the video's own first frame, so the picture is there
 * at once and the video takes over without a jump. Anyone who has asked for
 * reduced motion matches neither <source>, so they keep the still and download
 * no video.
 *
 * Footage: https://mixkit.co/free-stock-video/aerial-shot-of-a-beach-with-sea-waves-1087/
 * (Mixkit Stock Video Free License: commercial use, no attribution needed). Cut
 * from the 4K file, with its last 1.25s dissolved into its first so it loops.
 */
function BeachVideo() {
  return (
    <div aria-hidden="true">
      <picture>
        <source media={TALL} srcSet="/hero/beach-tall.webp" />
        <img
          src="/hero/beach-wide.webp"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </picture>
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        tabIndex={-1}
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source media={`${MOTION_OK} and ${TALL}`} src="/hero/beach-tall.mp4" type="video/mp4" />
        <source media={MOTION_OK} src="/hero/beach-wide.mp4" type="video/mp4" />
      </video>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-4rem)] scroll-mt-16 flex items-center overflow-hidden bg-gray-900"
    >
      <BeachVideo />

      {/* Shade only where the copy sits, so the rest of the picture stays clear:
          from the left on wide screens, all over on narrow ones. */}
      <div
        className="absolute inset-0 bg-black/40 lg:bg-transparent lg:bg-gradient-to-r lg:from-black/70 lg:via-black/30 lg:to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center lg:text-left">
        <h1 className="text-4xl sm:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6">
          <span className="block">
            <Word delay={0.1}>See</Word>{' '}
            <Word delay={0.19}>India,</Word>
          </span>
          {/* Grouped so the drawn rule can span exactly the italic phrase */}
          <span className="relative inline-block">
            <Word delay={0.28} className="italic font-light">from</Word>{' '}
            <Word delay={0.37} className="italic font-light">sea</Word>{' '}
            <Word delay={0.46} className="italic font-light">to</Word>{' '}
            <Word delay={0.55} className="italic font-light">summit</Word>
            <span
              className="hero-rule absolute left-0 right-0 -bottom-1 h-px bg-white/45"
              style={{ animationDelay: '1.15s' }}
              aria-hidden="true"
            />
          </span>
        </h1>

        <p
          className="hero-rise text-base sm:text-lg text-gray-100 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
          style={{ animationDelay: '0.75s' }}
        >
          Quiet beaches in the Andamans, high passes in Ladakh, the old trail to
          Kedarnath. Tell us where you want to go and we&apos;ll plan the rest.
        </p>

        <div
          className="hero-rise flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          style={{ animationDelay: '0.9s' }}
        >
          <a
            href="#packages"
            className="inline-block bg-white text-gray-900 text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-gray-100 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 transition-all duration-300"
          >
            Explore Packages
          </a>
          <a
            href="#contact"
            className="inline-block border border-white text-white text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300"
          >
            Plan My Trip
          </a>
        </div>
      </div>
    </section>
  )
}
