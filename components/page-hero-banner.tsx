import Image from 'next/image';

type PageHeroBannerProps = {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  titleSize?: 'default' | 'small';
};

export function PageHeroBanner({ eyebrow, title, description, image, imageAlt, titleSize = 'default' }: PageHeroBannerProps) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-8xl px-5 pb-2 pt-8 sm:px-6 lg:px-8 lg:pt-10">
        <div className="relative overflow-hidden rounded-[2rem] shadow-[0_28px_60px_rgba(17,24,39,0.12)] lg:rounded-[2.2rem]">
          <div className="relative h-[280px] sm:h-[320px] lg:h-[380px]">
            <Image src={image} alt={imageAlt} fill priority className="object-cover" sizes="(max-width: 1536px) 100vw, 1400px" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,12,24,0.72)_0%,rgba(8,12,24,0.5)_28%,rgba(8,12,24,0.18)_56%,rgba(8,12,24,0.06)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0)_100%)]" />

            <div className="relative flex h-full items-center px-7 sm:px-10 lg:px-14">
              <div className="max-w-[860px]">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.4em] text-white/92 sm:text-xs lg:text-[0.82rem]">{eyebrow}</p>
                <h1
                  className={
                    titleSize === 'small'
                      ? 'mt-4 max-w-[16ch] font-display text-[1.6rem] leading-[0.95] tracking-[-0.045em] text-white sm:text-[2.05rem] lg:text-[2.55rem]'
                      : 'mt-4 max-w-[11ch] font-display text-[2.2rem] leading-[0.92] tracking-[-0.055em] text-white sm:text-[2.95rem] lg:text-[3.85rem]'
                  }
                >
                  {title}
                </h1>
                {description ? (
                  <p className="mt-5 max-w-[980px] text-[1rem] leading-[1.55] text-white/80 sm:text-[1.08rem] lg:text-[1.28rem]">
                    {description}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
