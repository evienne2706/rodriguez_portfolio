import heroBg from '../../assets/hero/me hero.png'
import instagram from '../../assets/contacts/instagram.svg'
import whatsapp from '../../assets/contacts/whatsapp.svg'
import facebook from '../../assets/contacts/facebook.svg'
import strawberry from '../../assets/strawberry tab icon.svg'

export const Hero = () => {

  return (
    
    <>
    <section
      id='Home'
      className='flex min-h-screen bg-cover bg-center bg-no-repeat flex-col justify-end gap-6 px-6 pb-10 md:px-20'
      style={{ backgroundImage: `url(${heroBg})` }}
    >

      {/* name ko (genevieve rodriguez) */}
      <div className='flex flex-col'>
        <h1 className='text-5xl font-extrabold leading-none text-primary text-shadow-xl md:text-7xl lg:text-8xl'>
          {'Genevieve'.split('').map((letter, i) => (
            <span key={i} className='inline-block animate-rise' style={{ animationDelay: `${i * 0.08}s` }}>
              {letter}
            </span>
          ))}
        </h1>
        <h1 className='ml-30 text-4xl font-extrabold leading-none text-secondary text-shadow-xl md:ml-32 md:text-6xl lg:ml-60 lg:text-7xl'>
          {'Rodriguez'.split('').map((letter, i) => (
            <span key={i} className='inline-block animate-rise' style={{ animationDelay: `${0.8 + i * 0.08}s` }}>
              {letter}
            </span>
          ))}
        </h1>
      </div>

      {/* mga badges (it student & traditional artist) */}
      <div className='flex flex-col items-end gap-2'>
        <h2 className='whitespace-nowrap rounded-2xl bg-primary px-7 py-1.5 text-xs font-bold shadow-xl md:px-10 md:text-base transition duration-300 hover:bg-accent-two hover:text-secondary hover:scale-110
        animate-rise' style={{ animationDelay: '1.6s' }}>
          IT STUDENT
        </h2>
        <h2 className='whitespace-nowrap rounded-2xl bg-primary px-7 py-1.5 text-xs font-bold shadow-xl md:px-10 md:text-base transition duration-300 hover:bg-accent-two hover:text-secondary hover:scale-110
        animate-rise' style={{ animationDelay: '1.8s' }}>
          TRADITIONAL ARTIST
        </h2>
      </div>

      {/* mga social icons sa gilid */}
      <div className='flex items-end gap-2 self-end'>
        <a href='https://www.instagram.com/gnvv_evienne' target='_blank' rel='noopener noreferrer' aria-label='Instagram'>
          <img src={instagram} alt='instagram icon' className='h-8 w-8 animate-pop md:h-10 md:w-10' style={{ animationDelay: '2.1s' }} />
        </a>
        <a href='https://wa.me/639946915469' target='_blank' rel='noopener noreferrer' aria-label='WhatsApp'>
          <img src={whatsapp} alt='whatsapp icon' className='h-8 w-8 animate-pop md:h-10 md:w-10' style={{ animationDelay: '2.3s' }} />
        </a>
        <a href='https://www.facebook.com/genevieve.rodriguez.2730' target='_blank' rel='noopener noreferrer' aria-label='Facebook'>
          <img src={facebook} alt='facebook icon' className='h-8 w-8 animate-pop md:h-10 md:w-10' style={{ animationDelay: '2.5s' }} />
        </a>
      </div>    
    </section>

    <div className='flex overflow-hidden border-y-2 border-ink bg-primary py-3'>

      {/* group 1 */}
      <div className='flex shrink-0 animate-marquee items-center gap-6 pr-6 font-bold text-ink md:text-xl'>
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
      </div>

      {/* group 2: eksaktong kopya */}
      <div className='flex shrink-0 animate-marquee items-center gap-6 pr-6 font-bold text-ink md:text-xl'>
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        |<span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>IT STUDENT</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
        <span className='whitespace-nowrap'>TRADITIONAL ARTIST</span>
        <img src={strawberry} alt='' className='h-6 w-6' />
      </div>

    </div>
    
    </>
  )
}