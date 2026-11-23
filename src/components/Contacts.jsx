import facebook from '../../assets/contacts/facebook ink.svg'
import github from '../../assets/contacts/github ink.svg'
import instagram from '../../assets/contacts/instagram ink.svg'
import mail from '../../assets/contacts/mail ink.svg'
import whatsapp from '../../assets/contacts/whatsapp ink.svg'

export const Contacts = () => {
  return (
    <section className='bg-primary'>

        {/*container ng lahatz*/}
        <div className='flex flex-col items-center text-center p-10 md:flex-row md:items-center md:gap-13 lg:gap-60 md:justify-center'>

            {/* title: naka-column pa rin dalawang h1 */}
            <div className='flex flex-col md:items-start'>
                <h1 className='text-4xl md:text-6xl font-extrabold text-ink'>Contacts</h1>
                <h1 className='text-2xl md:text-4xl font-medium text-ink mb-8 md:mb-0'>Feel free to reach out!</h1>
            </div>

            <div className='flex flex-col'>
              {/*mga contacts ko*/}
              <a href='' className='flex gap-5 font-medium mb-2 md:text-lg'>
                  <img src={mail} alt='gmail' />
                  gev27rodriguez@gmail.com
              </a>

              <a href='' className='flex gap-5 font-medium mb-2 md:text-lg'>
                  <img src={instagram} alt='insta' />
                  gnvv_evienne
              </a>

              <a href='' className='flex gap-5 font-medium mb-2 md:text-lg'>
                  <img src={facebook} alt='facebook' />
                  Genevieve Rodriguez
              </a>

              <a href='' className='flex gap-5 font-medium mb-2 md:text-lg'>
                  <img src={whatsapp} alt='wazzap' />
                  09946915469
              </a>

              <a href='' className='flex gap-5 font-medium md:text-lg'>
                  <img src={github} alt='github' />
                  evienne2706
              </a>
            </div>
        </div>
        
    </section>
  )
}
