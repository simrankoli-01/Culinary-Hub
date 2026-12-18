import React from 'react'
import { CiClock1 } from 'react-icons/ci'
import { FaRegClock } from 'react-icons/fa'
import { LuHeart, LuSparkles, LuCompass, } from 'react-icons/lu'

const FEATURES = [
  {
    number: '01',
    label: 'Passion',
    title: 'Made with love',
    description:
      'Discover thoughtfully curated recipes crafted to bring warmth, comfort, and happiness to your everyday table.',
    icon: LuHeart,
    accentBg: 'bg-rose-50',
    accentBorder: 'border-rose-200/70',
    iconColor: 'text-rose-600',
    labelColor: 'text-rose-600',
  },
  {
    number: '02',
    label: 'Simplicity',
    title: 'Effortless cooking',
    description:
      'Clear instructions, honest ingredients, and realistic prep times—so anyone can cook with confidence.',
    icon: LuSparkles,
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-200/70',
    iconColor: 'text-amber-600',
    labelColor: 'text-amber-600',
  },
  {
    number: '03',
    label: 'Discovery',
    title: 'Flavours without borders',
    description:
      'From quick 15-minute weekday meals to crowd-favourite classics, explore global cuisines in one place.',
    icon: LuCompass,
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-200/70',
    iconColor: 'text-emerald-600',
    labelColor: 'text-emerald-700',
  },
  {
    number: '04',
    label: 'CONVENIENCE',
    title: 'Save your Time',
    description:
      'Find quick and easy meals perfect for busy days when you still want something delicious.',
    icon: FaRegClock,
    accentBg: 'bg-blue-50',
    accentBorder: 'border-blue-200/70',
    iconColor: 'text-blue-600',
    labelColor: 'text-blue-700',
  },
]

const WhyUs = () => {
  return (
    <section className='w-full bg-stone-50/70 px-4 sm:px-8 md:px-12 py-16 sm:py-20 md:py-24'>
      <div className='max-w-7xl mx-auto'>
        {/* Section Heading */}
        <div className='flex flex-col items-center justify-center text-center mb-12 md:mb-16'>
          <span className='inline-block text-xs font-[garet] uppercase tracking-[0.2em] text-amber-600 font-semibold mb-2.5'>
            The Culinary Experience
          </span>

          <h2 className='text-3xl sm:text-4xl md:text-5xl capitalize font-[garet] text-stone-900 tracking-tight'>
            Why Culinary Hub?
          </h2>

          <p className='text-sm sm:text-base md:text-lg font-[garet] text-stone-500 mt-3 max-w-2xl leading-relaxed'>
            More than just recipes — your little corner of inspiration, creativity, and delicious discoveries.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8'>
          {FEATURES.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.number}
                className='group relative flex flex-col justify-between bg-white rounded-3xl border border-stone-200/80 p-7 sm:p-9 shadow-xs hover:shadow-xl hover:shadow-stone-900/5 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden'
              >
                <span className='pointer-events-none select-none absolute -top-3 right-5 font-[aurora] text-7xl sm:text-8xl text-stone-100 group-hover:text-amber-100/70 transition-colors duration-300'>
                  {item.number}
                </span>

                <div className='relative'>
                  <div
                    className={`w-12 h-12 rounded-2xl ${item.accentBg} border ${item.accentBorder} flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300`}
                  >
                    <Icon className={`w-5 h-5 ${item.iconColor}`} />
                  </div>

                  <p
                    className={`font-[garet] text-xs font-semibold uppercase tracking-[0.18em] ${item.labelColor} mb-1.5`}
                  >
                    {item.number} — {item.label}
                  </p>

                  <h3 className='font-[aurora] text-2xl sm:text-3xl text-stone-900 leading-snug mb-3'>
                    {item.title}
                  </h3>

                  <p className='font-[garet] text-sm sm:text-base text-stone-500 leading-relaxed'>
                    {item.description}
                  </p>
                </div>

                <div className='relative mt-8 pt-4 border-t border-stone-100 flex items-center gap-2'>
                  <span className='h-1.5 w-8 rounded-full bg-stone-200 group-hover:w-14 group-hover:bg-amber-500 transition-all duration-300' />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyUs