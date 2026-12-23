import Image from 'next/image'

/** Ember logo: the gradient S mark plus the wordmark. */
export const Logo = ({ size = 'md' }: { size?: 'md' | 'lg' }) => (
  <span className="inline-flex items-center gap-2">
    <Image
      src="/assets/favicon.png"
      alt=""
      width={219}
      height={178}
      className={size === 'lg' ? 'h-9 w-auto' : 'h-7 w-auto'}
      priority={size === 'md'}
    />
    <span className={`${size === 'lg' ? 'text-xl' : 'text-lg'} font-semibold tracking-tight text-white`}>SAMKIEL</span>
  </span>
)
