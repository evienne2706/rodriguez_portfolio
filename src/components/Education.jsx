import dita from '../../assets/education/dita logo.png'
import des from '../../assets/education/des logo.png'
import ercihs from '../../assets/education/ercihs logo.png'
import cvsu from '../../assets/education/cvsu logo.png'

export const Education = () => {
  return (

    <section id='Education' className='bg-primary px-9 py-17 md:py-25'>
        
        {/* wrapper: dito nakabase ang lapad ng cards at achievements */}
        <div className='reveal mx-auto w-fit max-w-full'>
            
            <h1 className='text-ink font-extrabold mb-4 md:mb-8 text-3xl md:text-7xl w-fit border-b-4 border-accent-two pb-1'>Education</h1>

            {/* school logos with card bg */}
            <div className='flex flex-col items-center justify-center gap-5 pb-5 md:flex-row md:flex-wrap'>

                {/* dita logo */}
                <div className='flex flex-col gap-3 items-center bg-secondary p-6 rounded-4xl w-full max-w-70 min-h-110 md:max-w-80 md:min-h-120 border-4 border-ink 
                   shadow-[8px_8px_0_0_var(--color-ink)] transition duration-300 hover:border-accent-two hover:shadow-[8px_8px_0_0_var(--color-accent-two)]'>
                    <div className='bg-accent-one p-6 rounded-4xl transition duration-300 hover:scale-103'>
                        <a href='https://www.facebook.com/ditanons/' target='_blank' rel='noopener noreferrer'>
                            <img src={dita} alt='dita-logo' className='drop-shadow-2xl object-contain w-45 h-45 md:w-55 md:h-55' />
                        </a>  
                    </div>
                    <h3 className='text-secondary bg-accent-two py-1 rounded-4xl w-full font-bold text-center md:text-lg'>
                    2013 - 2014
                    </h3>
                    <h3 className=' text-ink flex-1 flex items-center justify-center font-bold text-center text-lg md:text-xl'>
                        Dita Elementary School
                    </h3>
                </div>

                {/* des logo */}
                <div className='flex flex-col gap-3 items-center bg-secondary p-6 rounded-4xl w-full max-w-70 min-h-110 md:max-w-80 md:min-h-120 border-4 border-ink 
                   shadow-[8px_8px_0_0_var(--color-ink)] transition duration-300 hover:border-accent-two hover:shadow-[8px_8px_0_0_var(--color-accent-two)]'>
                    <div className='bg-accent-one p-6 rounded-4xl transition duration-300 hover:scale-103'>
                        <a href='https://www.facebook.com/DepEdDES107901/' target='_blank' rel='noopener noreferrer'>
                            <img src={des} alt='des-logo' className='drop-shadow-2xl object-contain w-45 h-45 md:w-55 md:h-55' />
                        </a>
                    </div>
                    <h3 className='text-secondary bg-accent-two py-1 rounded-4xl w-full font-bold text-center md:text-lg'>
                    2014 - 2019
                    </h3>
                    <h3 className='text-ink flex-1 flex items-center justify-center font-bold text-center text-lg md:text-xl'>
                        Dasmariñas Elementary School
                    </h3>
                </div>

                {/* ercihs logo */}
                <div className='flex flex-col gap-3 items-center bg-secondary p-6 rounded-4xl w-full max-w-70 min-h-110 md:max-w-80 md:min-h-120 border-4 border-ink 
                   shadow-[8px_8px_0_0_var(--color-ink)] transition duration-300 hover:border-accent-two hover:shadow-[8px_8px_0_0_var(--color-accent-two)]'>
                    <div className='bg-accent-one p-6 rounded-4xl transition duration-300 hover:scale-103'>
                        <a href='https://www.facebook.com/DepEdTayoERCIHS301179/' target='_blank' rel='noopener noreferrer'>
                            <img src={ercihs} alt='ercihs-logo' className='drop-shadow-2xl object-contain w-45 h-45 md:w-55 md:h-55' />
                        </a>
                    </div>
                    <h3 className='text-secondary bg-accent-two py-1 rounded-4xl w-full font-bold text-center md:text-lg'>
                    2019 - 2025
                    </h3>
                    <h3 className='text-ink flex-1 flex items-center justify-center font-bold text-center text-lg md:text-xl'>
                        Emmanuel Resurreccion Congressional Integrated High School
                    </h3>
                </div>

                {/* cvsu logo */}
                <div className='flex flex-col gap-3 items-center bg-secondary p-6 rounded-4xl w-full max-w-70 min-h-110 md:max-w-80 md:min-h-120 border-4 border-ink 
                   shadow-[8px_8px_0_0_var(--color-ink)] transition duration-300 hover:border-accent-two hover:shadow-[8px_8px_0_0_var(--color-accent-two)]'>
                    <div className='bg-accent-one p-6 rounded-4xl transition duration-300 hover:scale-103'>
                        <a href='https://www.facebook.com/CaviteStateUniversitySilangCampus/' target='_blank' rel='noopener noreferrer'>
                            <img src={cvsu} alt='cvsu-logo' className='drop-shadow-2xl object-contain w-45 h-45 md:w-55 md:h-55' />
                        </a> 
                    </div>
                    <h3 className='text-secondary bg-accent-two py-1 rounded-4xl w-full font-bold text-center md:text-lg'>
                    2025 - Current
                    </h3>
                    <h3 className='text-ink flex-1 flex items-center justify-center font-bold text-center text-lg md:text-xl'>
                        Cavite State University - Silang Campus
                    </h3> 
                </div> 
            </div>

            {/* achievements list part */}
            <div className='bg-accent-two text-secondary p-8 rounded-4xl'>
                <h3 className='font-bold pb-2 text-lg'>Achievements</h3>

                <div className='flex flex-col md:flex-row md:gap-10 lg:gap-50'>
                    <ul className='list-disc list-inside text-base md:text-lg'>
                        <li>DOST-SEI Scholar - 2025</li>
                        <li>Dean's Lister - 1st Year, 2nd Semester</li>
                        <li>Senior High School Graduate with High Honors</li>
                    </ul>

                    <ul className='list-disc list-inside text-base md:text-lg'>
                        <li>Grade 10 Moving-Up Graduate with High Honors</li>
                        <li>Consistent Honor Student - Grade 6 to Senior High School</li>
                        <li>Gawad Karangalan Awardee - Grade 6</li>
                    </ul>
                </div>
            </div>
        </div>
        
    </section>

  )
}
