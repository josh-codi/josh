import React from 'react'
import Button from '../../Common/Button'

function Contact() {
  return (
    <div id='contact' className='w-full flex justify-center flex-col items-center my-20 lg:my-32 px-2 xs:px-10 sm:px-20 lg:px-32 xl:px-56'>
      <h1 className='text-3xl md:text-5xl xl:text-7xl font-bold'>Get In Touch</h1><br />
      <p className='text-center md:text-[0.9rem] text-[0.75rem]'>I’m available for remote opportunities and relocation. Whether it’s a product, frontend, or mobile engineering role, I respond quickly to meaningful collaborations.</p>
      <br />
      <div className='text-center md:text-[0.9rem] text-[0.75rem]'>
        <p><strong>Email:</strong> <a href='mailto:odamejoshua37@gmail.com' className='text-theme'>odamejoshua37@gmail.com</a></p>
        <p><strong>Phone:</strong> <a href='tel:+233542893124' className='text-theme'>+233542893124</a></p>
        <p><strong>LinkedIn:</strong> <a href='https://linkedin.com/in/odamejoshua' target='_blank' rel='noreferrer' className='text-theme'>linkedin.com/in/odamejoshua</a></p>
        <p><strong>Website:</strong> <a href='https://joshod.vercel.app' target='_blank' rel='noreferrer' className='text-theme'>joshod.vercel.app</a></p>
      </div>
      <br />
      <div className="flex">
        <a href='https://wa.me/233542893124'><i className="fab fa-whatsapp mx-3 md:text-2xl"></i></a>
        <a href='mailto:odamejoshua37@gmail.com'><i className="fa fa-envelope mx-3 md:text-2xl"></i></a>
        <a href='https://linkedin.com/in/odamejoshua'><i className="fab fa-linkedin mx-3 md:text-2xl"></i></a>
        <a href='https://github.com/josh-codi'><i className="fab fa-github mx-3 md:text-2xl"></i></a>
      </div>
      <br /><br />
      <Button text={'Say Hello'} link={'https://wa.me/233542893124'} />
    </div>
  )
}

export default Contact