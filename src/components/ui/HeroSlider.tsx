import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Zap, Award, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/common/Button';

interface SlideData {
  id: number;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  primaryAction: { label: string; href: string };
  secondaryAction: { label: string; href: string };
  metrics: { icon: React.ReactNode; label: string }[];
}

const slides: SlideData[] = [
  {
    id: 1,
    badge: 'Industrial & Commercial HVAC Leaders',
    title: 'High-Efficiency Engineered',
    highlight: 'Climate Solutions',
    description:
      'Turnkey commercial VRV/VRF systems, central chillers, and precision ventilation built to lower operational costs and ensure thermal consistency.',
    primaryAction: { label: 'Explore Products', href: '/products' },
    secondaryAction: { label: 'Request Site Audit', href: '/contact' },
    metrics: [
      { icon: <Zap className="h-4 w-4 text-accent-yellow" />, label: 'Up to 35% Energy Savings' },
      {
        icon: <ShieldCheck className="h-4 w-4 text-industrial-red" />,
        label: 'Certified HVAC Engineers',
      },
    ],
  },
  {
    id: 2,
    badge: 'Precision Engineering & AMC',
    title: 'Mission-Critical Cooling &',
    highlight: '24/7 Rapid AMC',
    description:
      'Guaranteed uptime for healthcare facilities, data centers, modern commercial towers, and industrial manufacturing plants across Tamil Nadu.',
    primaryAction: { label: 'Our Services', href: '/services' },
    secondaryAction: { label: 'View Project Portfolio', href: '/projects' },
    metrics: [
      { icon: <Award className="h-4 w-4 text-accent-yellow" />, label: '750+ Completed Projects' },
      {
        icon: <ShieldCheck className="h-4 w-4 text-industrial-red" />,
        label: '4-Hour Emergency SLA',
      },
    ],
  },
];

export const HeroSlider: React.FC = () => {
  return (
    <div className="relative w-full bg-secondary-bg overflow-hidden border-b border-border-subtle">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        speed={700}
        autoplay={{ delay: 6500, disableOnInteraction: false }}
        pagination={{
          clickable: true,
          el: '.custom-hero-pagination',
        }}
        navigation={{
          prevEl: '.hero-btn-prev',
          nextEl: '.hero-btn-next',
        }}
        className="w-full"
      >
        {slides.map(slide => (
          <SwiperSlide key={slide.id}>
            <div className="relative min-h-[520px] sm:min-h-[580px] lg:min-h-[620px] flex items-center py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              {/* Subtle background technical grid pattern */}
              <div
                className="absolute inset-0 opacity-25 pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(#667085 0.75px, transparent 0.75px), radial-gradient(#667085 0.75px, #f1f4f7 0.75px)',
                  backgroundSize: '30px 30px',
                  backgroundPosition: '0 0, 15px 15px',
                }}
              />

              <div className="relative z-10 max-w-3xl">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-white text-industrial-red border border-border-subtle shadow-xs mb-6">
                    <span className="h-2 w-2 rounded-full bg-industrial-red animate-pulse" />
                    {slide.badge}
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary-text leading-tight"
                >
                  {slide.title} <span className="text-industrial-red">{slide.highlight}</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-6 text-base sm:text-lg text-steel-grey max-w-2xl leading-relaxed"
                >
                  {slide.description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-8 flex flex-wrap items-center gap-4"
                >
                  <Link to={slide.primaryAction.href}>
                    <Button variant="primary" size="lg" className="gap-2">
                      <span>{slide.primaryAction.label}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>

                  <Link to={slide.secondaryAction.href}>
                    <Button variant="secondary" size="lg">
                      {slide.secondaryAction.label}
                    </Button>
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="mt-10 pt-6 border-t border-border-strong/40 flex flex-wrap items-center gap-6"
                >
                  {slide.metrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-steel-grey-dark"
                    >
                      <div className="p-1 rounded bg-white shadow-xs border border-border-subtle">
                        {metric.icon}
                      </div>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Slider Navigation & Pagination Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 flex items-center justify-between relative z-20">
        <div className="custom-hero-pagination flex items-center gap-2 [&_.swiper-pagination-bullet]:h-2 [&_.swiper-pagination-bullet]:w-6 [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-steel-grey-light/50 [&_.swiper-pagination-bullet-active]:bg-industrial-red [&_.swiper-pagination-bullet-active]:w-10 [&_.swiper-pagination-bullet]:transition-all" />

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous Slide"
            className="hero-btn-prev h-9 w-9 rounded-md bg-white border border-border-subtle hover:border-industrial-red text-primary-text hover:text-industrial-red flex items-center justify-center transition-colors cursor-pointer shadow-xs"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next Slide"
            className="hero-btn-next h-9 w-9 rounded-md bg-white border border-border-subtle hover:border-industrial-red text-primary-text hover:text-industrial-red flex items-center justify-center transition-colors cursor-pointer shadow-xs"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
