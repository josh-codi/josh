import React from 'react'
import josh from '../../Assets/images/Josh.jpeg'

function About() {
    const skills = [
        'Product Engineering & UI Architecture',
        'Frontend Infrastructure & Web Performance',
        'Scalable Client-Side Design',
        'Event-Driven & Real-Time Systems',
        'TypeScript, JavaScript, Python, C#',
        'React, Next.js, React Native',
        'API Design (REST, GraphQL)',
        'CI/CD, AWS, Docker, Kubernetes, Terraform'
    ]
    return (
        <div id='about' className='aboutSec w-full flex items-start my-20 lg:my-32 px-2 xs:px-10 sm:px-20 lg:px-32 xl:px-56'>
            <section className="flex flex-col items-center md:items-start w-full md:max-w-[500px]">
                <div className='text-theme text-xl sm:text-3xl font-extrabold py-1 md:hidden'>About Me</div>
                <div className="md:hidden flex items-center justify-center mt-1 w-[200px] mb-3 ">
                    <div className="border-b w-full border-gray-500"></div>
                    <small className="fa fa-circle text-gray-300"></small>
                    <div className="border-b w-full border-gray-500"></div>
                </div>
                <div className="md:flex items-center hidden mb-5 w-full pr-16">
                    <div className='text-theme text-lg xl:text-xl font-semibold py-1 mr-2 '>About Me</div>
                    <div className="grow border-b border-gray-500"></div>
                </div>

                <div className="flex flex-col md:items-start md:text-left text-center">
                    <p className='text-[0.8rem] lg:text-[1rem]'>Software Engineer with 7+ years of experience building product platforms that operate at scale. I bring strong frontend and full-stack architecture experience with a product-engineering mindset focused on real user journeys, reliability, and long-term system evolution.</p>
                    <br />
                    <p className='text-[0.8rem] lg:text-[1rem]'>Experienced in designing high-traffic web systems using TypeScript, C#, and Python, with an end-to-end perspective across backend, web, and mobile user experiences.</p>
                    <br />
                    <p className='text-[0.8rem] lg:text-[1rem]'>Final Year Project: Augmented Reality map for navigating campus infrastructures.</p>
                    <br />
                    <p className='text-[0.8rem] lg:text-[1rem]'>Core skills and domain strengths include:</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                        {
                            skills.map((skill, idx) => <aside key={idx} className="flex">
                                <i className="fa fa-caret-right text-themeFade mr-2"></i>
                                <small>{skill}</small>
                            </aside>)
                        }
                    </div>
                </div>
            </section>

            <section className="relative w-fit h-fit mt-[30px] md:flex hidden">
                <section className='w-[200px] md:w-[250px] lg:w-[300px] h-[400px] absolute -top-[30px] -right-[30px] scaleanimate border-2 border-themeFade border-solid'>
                    <img src={josh} alt="" className='object-cover w-full h-full' />
                </section>
                <div className='w-[200px] md:w-[250px] lg:w-[300px] h-[400px] border-2 border-themeFade border-dashed'></div>
            </section>


        </div>
    )
}

export default About