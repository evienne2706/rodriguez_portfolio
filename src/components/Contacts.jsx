import facebook from '../../assets/contacts/facebook ink.svg'
import github from '../../assets/contacts/github ink.svg'
import instagram from '../../assets/contacts/instagram ink.svg'
import mail from '../../assets/contacts/mail ink.svg'
import whatsapp from '../../assets/contacts/whatsapp ink.svg'

export const Contacts = () => {
  return (
    <section id='Contacts' className='bg-primary'>

        {/*container ng lahatz*/}
        <div className='flex flex-col items-center text-center p-10 md:flex-row md:items-center md:gap-13 lg:gap-60 md:justify-center'>

            {/* title: naka-column pa rin dalawang h1 */}
            <div className='flex flex-col md:items-start'>
                <h1 className='text-4xl md:text-6xl font-extrabold text-ink'>Contacts</h1>
                <h1 className='text-2xl md:text-4xl font-medium text-ink mb-8 md:mb-0'>Feel free to reach out!</h1>
            </div>

            <div className='flex flex-col'>
              {/*mga contacts ko*/}
              <a href='https://mail.google.com/mail/?view=cm&to=gev27rodriguez@gmail.com' target='_blank' className='flex gap-5 font-medium mb-2 md:text-lg transition duration-300 hover:scale-105 origin-left hover:text-accent-two'>
                  <img src={mail} alt='gmail' className='h-6 w-6 shrink-0'/>
                  gev27rodriguez@gmail.com
              </a>

              <a href='https://www.instagram.com/gnvv_evienne' target='_blank' className='flex gap-5 font-medium mb-2 md:text-lg transition duration-300 hover:scale-105 origin-left hover:text-accent-two'>
                  <img src={instagram} alt='insta' className='h-6 w-6 shrink-0' />
                  gnvv_evienne
              </a>

              <a href='https://www.facebook.com/genevieve.rodriguez.2730' target='_blank' className='flex gap-5 font-medium mb-2 md:text-lg transition duration-300 hover:scale-105 origin-left hover:text-accent-two'>
                  <img src={facebook} alt='facebook' className='h-6 w-6 shrink-0' />
                  Genevieve Rodriguez
              </a>

              <a href='https://wa.me/639946915469' target='_blank' className='flex gap-5 font-medium mb-2 md:text-lg transition duration-300 hover:scale-105 origin-left hover:text-accent-two'>
                  <img src={whatsapp} alt='wazzap' className='h-6 w-6 shrink-0' />
                  09946915469
              </a>

              <a href='https://github.com/evienne2706' target='_blank' className='flex gap-5 font-medium md:text-lg transition duration-300 hover:scale-105 origin-left hover:text-accent-two'>
                  <img src={github} alt='github' className='h-6 w-6 shrink-0' />
                  evienne2706
              </a>
            </div>
        </div>
        
    </section>
  )
}
