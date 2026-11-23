import philoPoster from '../../assets/projects/philo poster.jpeg'
import cvsuPoster from '../../assets/projects/cvsu 101 poster.png'
import nicnacnoe from '../../assets/projects/nic nac noe.png'
import povertyPoster from '../../assets/projects/gned 07 poster.png'

export const Projects = () => {
    return (
        <section id='Projects' className='bg-secondary px-9 py-17 md:py-25'>
            
            {/*parent container ng lahats*/}
            <div className='mx-auto w-fit max-w-full'>

               <h1 className='text-ink font-extrabold pb-4 md:pb-8 text-3xl md:text-5xl'>Projects</h1>

                {/*container ng mga projects ko*/}
               <div className='flex flex-col justify-center gap-5 pb-5 md:flex-row md:flex-wrap'>

                    {/*philosophy poster card*/}
                    <div className='bg-accent-one rounded-4xl p-6 w-70 h-130 md:w-80 md:h-140'>
                        <img src={philoPoster} alt='philo-poster' className='rounded-4xl mb-3 shadow-xl' />  
                        
                        <h3 className='bg-accent-two text-secondary py-1 rounded-4xl font-bold text-center md:text-lg'>
                            Depiction of Life
                        </h3>     

                        <h3 className='text-secondary text-center py-5 md:text-lg'>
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

                        <h3 className='bg-secondary text-center font-bold rounded-4xl mx-auto mt-2 p-0.5 w-23 md:w-27 md:text-lg'>
                            Drawing
                        </h3>    
                    </div>

                    {/*cvsu 101 poster card*/}
                    <div className='bg-accent-one rounded-4xl p-6 w-70 h-152 md:w-80 md:h-173'>
                        <img src={cvsuPoster} alt='philo-poster' className='rounded-4xl mb-3 shadow-xl' />  
                        
                        <h3 className='bg-accent-two text-secondary py-1 rounded-4xl font-bold text-center md:text-lg'>
                            CVSU 101
                        </h3>     

                        <h3 className='text-secondary text-center py-5 md:text-lg'>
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

                        <h3 className='bg-secondary text-center font-bold rounded-4xl mx-auto mt-2 p-0.5 w-23 md:w-27 md:text-lg'>
                            Drawing
                        </h3>    
                    </div>

                    {/*nic nac noe card*/}
                    <div className='bg-accent-one rounded-4xl p-6 w-70 h-117 md:w-80 md:h-133'>
                        <img src={nicnacnoe} alt='philo-poster' className='rounded-4xl mb-3 shadow-xl' />  
                        
                        <h3 className='bg-accent-two text-secondary py-1 rounded-4xl font-bold text-center md:text-lg'>
                            Nic Nac Noe Game
                        </h3>     

                        <h3 className='text-secondary text-center py-5 md:text-lg'>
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

                        <h3 className='bg-secondary text-center font-bold rounded-4xl mx-auto mt-2 p-0.5 w-23 md:w-27 md:text-lg'>
                            Source
                        </h3>    
                    </div>
                       
                    {/*poverty poster*/}
                    <div className='bg-accent-one rounded-4xl p-6 w-70 h-157 md:w-80 md:h-178'>
                        <img src={povertyPoster} alt='philo-poster' className='rounded-4xl mb-3 shadow-xl' />  
                        
                        <h3 className='bg-accent-two text-secondary py-1 rounded-4xl font-bold text-center md:text-lg'>
                            Chains of Poverty
                        </h3>     

                        <h3 className='text-secondary text-center py-5 md:text-lg'>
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

                        <h3 className='bg-secondary text-center font-bold rounded-4xl mx-auto mt-2 p-0.5 w-23 md:w-27 md:text-lg'>
                            Digital
                        </h3>    
                    </div>

               </div>

            </div>

        </section>
    )
}
