import philoPoster from '../../assets/projects/philo poster.jpeg'
import cvsuPoster from '../../assets/projects/cvsu 101 poster.png'
import nicnacnoe from '../../assets/projects/nic nac noe.png'
import povertyPoster from '../../assets/projects/gned 07 poster.png'

export const Projects = () => {
    return (
        <section id='Projects' className='bg-secondary px-9 py-17 md:py-25'>
            
            {/*parent container ng lahats*/}
            <div className='reveal mx-auto w-fit max-w-full'>

               <h1 className='text-ink font-extrabold mb-4 md:mb-8 text-3xl md:text-7xl w-fit border-b-4 border-accent-two pb-1 md:pb-4'>Projects</h1>

                {/*container ng mga projects ko*/}
                <div className='flex flex-col items-center md:flex-row md:flex-wrap md:items-stretch justify-center gap-5 pb-5'>

                    {/*philosophy poster card*/}
                    <div className='flex flex-col bg-accent-one rounded-4xl p-6 w-full max-w-70 md:max-w-80 border-4 border-ink 
                       shadow-[8px_8px_0_0_var(--color-ink)] transition duration-300 hover:border-accent-two hover:shadow-[8px_8px_0_0_var(--color-accent-two)]'>
                        <img src={philoPoster} alt='philo-poster' className='rounded-4xl mb-3 shadow-xl' />  
                        
                        <h3 className='bg-accent-two text-secondary py-1 rounded-4xl font-bold text-center md:text-lg'>
                            Depiction of Life
                        </h3>     

                        <h3 className='text-secondary text-center py-5 md:text-lg flex-1 flex items-center justify-center'>
                            A hand-crafted piece that reflects on how we depict life, 
                            using symbolism to show its meaning, struggles, and beauty, 
                            along with its lessons and experiences.
                        </h3>
                        
                        <div className='flex flex-row justify-center gap-2'>
                            <h3 className='bg-primary text-center font-bold rounded-4xl p-0.5 w-23 md:w-27 md:text-lg'>
                                Art
                            </h3>
                            <h3 className='bg-primary text-center font-bold rounded-4xl p-0.5 w-23 md:w-27 md:text-lg'>
                                Poster
                            </h3>
                        </div>

                        <a href='https://drive.google.com/file/d/1_13ETh4ffIKzAnS6_7m6u8HyPA7M7LQM/view?usp=drive_link' target='_blank' rel='noopener noreferrer'
                            className='block bg-secondary text-center font-bold rounded-4xl mx-auto mt-2 p-0.5 w-23 md:w-27 md:text-lg transition duration-300 hover:bg-accent-two hover:text-secondary'>
                                Drawing
                        </a>    
                    </div>

                    {/*cvsu 101 poster card*/}
                    <div className='flex flex-col bg-accent-one rounded-4xl p-6 w-full max-w-70 md:max-w-80 border-4 border-ink 
                       shadow-[8px_8px_0_0_var(--color-ink)] transition duration-300 hover:border-accent-two hover:shadow-[8px_8px_0_0_var(--color-accent-two)]'>
                        <img src={cvsuPoster} alt='cvsu-poster' className='rounded-4xl mb-3 shadow-xl' />  
                        
                        <h3 className='bg-accent-two text-secondary py-1 rounded-4xl font-bold text-center md:text-lg'>
                            CVSU 101
                        </h3>     

                        <h3 className='text-secondary text-center py-5 md:text-lg flex-1 flex items-center justify-center'>
                            A hand-drawn tribute to Cavite State University, capturing its identity, 
                            campus life, and the pride of being a Kabsuhenyo.
                        </h3>
                        
                        <div className='flex flex-row justify-center gap-2'>
                            <h3 className='bg-primary text-center font-bold rounded-4xl p-0.5 w-23 md:w-27 md:text-lg'>
                                Art
                            </h3>
                            <h3 className='bg-primary text-center font-bold rounded-4xl p-0.5 w-23 md:w-27 md:text-lg'>
                                Poster
                            </h3>
                        </div>

                        <a href='https://drive.google.com/file/d/1O65pFVdDr1gjJwDYYuoKSCG28fGMJRjs/view?usp=drive_link' target='_blank' rel='noopener noreferrer'
                            className='block bg-secondary text-center font-bold rounded-4xl mx-auto mt-2 p-0.5 w-23 md:w-27 md:text-lg transition duration-300 hover:bg-accent-two hover:text-secondary'>
                                Drawing
                        </a>       
                    </div>

                    {/*nic nac noe card*/}
                    <div className='flex flex-col bg-accent-one rounded-4xl p-6 w-full max-w-70 md:max-w-80 border-4 border-ink 
                       shadow-[8px_8px_0_0_var(--color-ink)] transition duration-300 hover:border-accent-two hover:shadow-[8px_8px_0_0_var(--color-accent-two)]'>
                        <img src={nicnacnoe} alt='nicnacnoe-game' className='rounded-4xl mb-3 shadow-xl' />  
                        
                        <h3 className='bg-accent-two text-secondary py-1 rounded-4xl font-bold text-center md:text-lg'>
                            Nic Nac Noe Game
                        </h3>     

                        <h3 className='text-secondary text-center py-5 md:text-lg flex-1 flex items-center justify-center'>
                            A two-player Tic-Tac-Toe game built with Java Swing, featuring a clickable 3x3 grid, 
                            automatic win/draw detection, and a reset button for new rounds.
                        </h3>
                        
                        <div className='flex flex-row justify-center gap-2'>
                            <h3 className='bg-primary text-center font-bold rounded-4xl p-0.5 w-23 md:w-27 md:text-lg'>
                                Java
                            </h3>
                            <h3 className='bg-primary text-center font-bold rounded-4xl p-0.5 w-23 md:w-27 md:text-lg'>
                                GUI
                            </h3>
                        </div>

                        <a href='https://github.com/archibb/nic-nac-noe' target='_blank' rel='noopener noreferrer'
                            className='block bg-secondary text-center font-bold rounded-4xl mx-auto mt-2 p-0.5 w-23 md:w-27 md:text-lg transition duration-300 hover:bg-accent-two hover:text-secondary'>
                                Source
                        </a>       
                    </div>
                       
                    {/*poverty poster*/}
                    <div className='flex flex-col bg-accent-one rounded-4xl p-6 w-full max-w-70 md:max-w-80 border-4 border-ink 
                       shadow-[8px_8px_0_0_var(--color-ink)] transition duration-300 hover:border-accent-two hover:shadow-[8px_8px_0_0_var(--color-accent-two)]'>
                        <img src={povertyPoster} alt='poverty-poster' className='rounded-4xl mb-3 shadow-xl' />  
                        
                        <h3 className='bg-accent-two text-secondary py-1 rounded-4xl font-bold text-center md:text-lg'>
                            Chains of Poverty
                        </h3>     

                        <h3 className='text-secondary text-center py-5 md:text-lg flex-1 flex items-center justify-center'>
                            A digital poster showing how globalization widens the North-South divide, 
                            contrasting wealth with struggle.
                        </h3>
                        
                        <div className='flex flex-row justify-center gap-2'>
                            <h3 className='bg-primary text-center font-bold rounded-4xl p-0.5 w-23 md:w-27 md:text-lg'>
                                Art
                            </h3>
                            <h3 className='bg-primary text-center font-bold rounded-4xl p-0.5 w-23 md:w-27 md:text-lg'>
                                Poster
                            </h3>
                        </div>

                        <a href='https://drive.google.com/file/d/1671YBT3YJhmjQUBivLixb9LDa9zQQlms/view?usp=drive_link' target='_blank' rel='noopener noreferrer'
                            className='block bg-secondary text-center font-bold rounded-4xl mx-auto mt-2 p-0.5 w-23 md:w-27 md:text-lg transition duration-300 hover:bg-accent-two hover:text-secondary'>
                                Digital
                        </a>        
                    </div>

               </div>

            </div>

        </section>
    )
}
