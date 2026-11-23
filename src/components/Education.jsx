import dita from '../../assets/education/dita logo.png'
import des from '../../assets/education/des logo.png'
import ercihs from '../../assets/education/ercihs logo.png'
import cvsu from '../../assets/education/cvsu logo.png'

export const Education = () => {
  return (

    <section id='Education' className='bg-primary px-9 py-17 md:py-25'>
        
        {/* wrapper: dito nakabase ang lapad ng cards at achievements */}
        <div className='mx-auto w-fit max-w-full'>
            
            <h1 className='text-ink font-extrabold pb-4 md:pb-8 text-3xl md:text-5xl'>Education</h1>

            {/* school logos with card bg */}
            <div className='flex flex-col items-center justify-center gap-5 pb-5 md:flex md:flex-row md:flex-wrap'>

                {/* dita logo */}
                <div className='flex flex-col gap-3 items-center bg-secondary p-6 rounded-4xl w-70 h-110 md:w-80 md:h-120'>
                    <div className='bg-accent-one p-6 rounded-4xl'>
                        <img src={dita} alt='dita-logo' className='drop-shadow-2xl box-content object-cover w-45 h-45 md:h-55 md:w-55' />
                    </div>
                    <h3 className='text-secondary bg-accent-two px-17 md:px-20 py-1 rounded-4xl font-bold text-center md:text-lg'>
                    2013 - 2014
                    </h3>
                    <h3 className='text-ink font-bold text-center text-xl md:text-2xl py-11 md:py-9.5'>
                        Dita Elementary School
                    </h3>
                </div>

                {/* des logo */}
                <div className='flex flex-col gap-3 items-center bg-secondary p-6 rounded-4xl w-70 h-110 md:w-80 md:h-120'>
                    <div className='bg-accent-one p-6 rounded-4xl'>
                        <img src={des} alt='des-logo' className='drop-shadow-2xl box-content object-cover w-45 h-45 md:h-55 md:w-55' />
                    </div>
                    <h3 className='text-secondary bg-accent-two px-17 md:px-20 py-1 rounded-4xl font-bold text-center md:text-lg'>
                    2014 - 2019
                    </h3>
                    <h3 className='text-ink font-bold text-center text-xl md:text-2xl py-8.5 md:py-6'>
                        Dasmariñas Elementary School
                    </h3>
                </div>

                {/* ercihs logo */}
                <div className='flex flex-col gap-3 items-center bg-secondary p-6 rounded-4xl w-70 h-110 md:w-80 md:h-120'>
                    <div className='bg-accent-one p-6 rounded-4xl'>
                        <img src={ercihs} alt='ercihs-logo' className='drop-shadow-2xl box-content object-cover w-45 h-45 md:h-55 md:w-55' />
                    </div>
                    <h3 className='text-secondary bg-accent-two px-17 md:px-20 py-1 rounded-4xl font-bold text-center md:text-lg'>
                    2019 - 2025
                    </h3>
                    <h3 className='text-ink font-bold text-center text-xl md:text-2xl py-4 md:py-1.5'>
                        Emmanuel Resurreccion Congressional Integrated High School
                    </h3>
                </div>

                {/* cvsu logo */}
                <div className='flex flex-col gap-3 items-center bg-secondary p-6 rounded-4xl w-70 h-110 md:w-80 md:h-120'>
                    <div className='bg-accent-one p-6 rounded-4xl'>
                        <img src={cvsu} alt='cvsu-logo' className='drop-shadow-2xl box-content object-cover w-45 h-45 md:h-55 md:w-55' />
                    </div>
                    <h3 className='text-secondary bg-accent-two px-15 md:px-18 py-1 rounded-4xl font-bold text-center md:text-lg'>
                    2025 - Current
                    </h3>
                    <h3 className='text-ink font-bold text-center text-xl md:text-2xl py-4.5 md:py-6'>
                        Cavite State University - Silang Campus
                    </h3> 
                </div> 
            </div>

            {/* achievements list part */}
            <div className='bg-accent-two text-secondary p-8 rounded-4xl w-full'>
                <h3 className='font-bold pb-2 text-lg'>Achievements</h3>

                <div className='flex flex-col md:flex-row md:gap-10 lg:gap-50'>
                    <ul className='list-disc list-inside text-md md:text-lg'>
                        <li>DOST-SEI Scholar - 2025</li>
                        <li>Dean's Lister - 1st Year, 2nd Semester</li>
                        <li>Senior High School Graduate with High Honors</li>
                    </ul>

                    <ul className='list-disc list-inside text-md md:text-lg'>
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
