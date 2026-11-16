import meAbout from '../../assets/about me/me about.png'
import vsCode from '../../assets/about me/vs code logo.png'
import figma from '../../assets/about me/figma logo.png'
import capcut from '../../assets/about me/capcut logo.png'
import canva from '../../assets/about me/canva logo.png'
import gdocs from '../../assets/about me/gdocs logo.png'
import gsheets from '../../assets/about me/gsheets logo.png'
import msWord from '../../assets/about me/ms word logo.png'
import msExcel from '../../assets/about me/ms excel logo.png'

export const About = () => {
  return (

    <section id='About' className='bg-secondary px-9 py-17 md:px-16 md:py-25 xl:p-41'>

      {/* main 2-column container (left: picture, right: lahat ng texts & tools) */}
      <div className='flex flex-col items-center gap-10 xl:flex-row xl:items-center xl:gap-12'>

        {/* left side: pic ku */}
        <div className='shrink-0'>
          <img
            src={meAbout}
            alt='pic ko, hehe'
            className='aspect-3/4 w-56 border-10 border-accent-one object-cover box-content md:w-80 md:border-14 xl:w-100'
          />
        </div>
        
        {/* right side: about me and tools na naka-column */}
        <div className='flex w-full min-w-0 flex-col gap-8'>
          
          {/* about section */}
          <div className='flex flex-col'>
            <h1 className='text-ink text-3xl font-extrabold md:text-5xl'>About</h1>
            <p className='text-ink mt-4 text-justify text-base md:text-2xl'>
              “I'm currently a 2nd year college student taking up BS Information Technology at 
              Cavite State University - Silang Campus. I love taking care of cattos and doggos sa campus
              and playing Genshin Impact during my free time (na gusto na pong mag-shift, eme).”
            </p>
          </div>

          {/* tools section */}
          <div className='flex flex-col gap-4'>
            <h1 className='text-ink text-3xl font-extrabold md:text-5xl'>Tools I Use</h1>

            {/* icons: iisang container, nag-wrap automatically */}
            <div className='flex flex-wrap justify-center gap-3 md:justify-center md:gap-4'>

              {/* first row of icons */}
              <div className='relative flex h-20 w-20 items-center justify-center rounded-full bg-accent-two md:h-28 md:w-28'>
                <img src={vsCode} alt='vs-code' className='absolute h-12 w-12 object-contain drop-shadow-2xl md:h-16 md:w-16' />
              </div>

              <div className='relative flex h-20 w-20 items-center justify-center rounded-full bg-accent-two md:h-28 md:w-28'>
                <img src={figma} alt='figma' className='absolute h-12 w-12 object-contain drop-shadow-2xl md:h-17 md:w-17' />
              </div>

              <div className='relative flex h-20 w-20 items-center justify-center rounded-full bg-accent-two md:h-28 md:w-28'>
                <img src={capcut} alt='capcut' className='absolute h-13 w-13 object-contain drop-shadow-2xl md:h-19 md:w-19' />
              </div>

              <div className='relative flex h-20 w-20 items-center justify-center rounded-full bg-accent-two md:h-28 md:w-28'>
                <img src={canva} alt='canva' className='absolute h-13 w-13 object-contain drop-shadow-2xl md:h-19 md:w-19' />
              </div>

              {/* second row of icons */}
              <div className='relative flex h-20 w-20 items-center justify-center rounded-full bg-accent-two md:h-28 md:w-28'>
                <img src={gdocs} alt='gdocs' className='absolute h-12 w-12 object-contain drop-shadow-2xl md:h-17 md:w-17' />
              </div>

              <div className='relative flex h-20 w-20 items-center justify-center rounded-full bg-accent-two md:h-28 md:w-28'>
                <img src={gsheets} alt='gsheets' className='absolute h-12 w-12 object-contain drop-shadow-2xl md:h-18 md:w-18' />
              </div>

              <div className='relative flex h-20 w-20 items-center justify-center rounded-full bg-accent-two md:h-28 md:w-28'>
                <img src={msWord} alt='word' className='absolute h-11 w-11 object-contain drop-shadow-2xl md:h-16 md:w-16' />
              </div>
                
              <div className='relative flex h-20 w-20 items-center justify-center rounded-full bg-accent-two md:h-28 md:w-28'>
                <img src={msExcel} alt='excel' className='absolute h-10 w-10 object-contain drop-shadow-2xl md:h-15 md:w-15' />
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>

  )
}
