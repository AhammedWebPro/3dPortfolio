import React from 'react'
import Title from '../components/Title'
import { techStackIcons, techStackImgs } from '../constants'
import TechModel from '../components/Models/TechModel/TechModel'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap/gsap-core'


const TechIcon = () => {

    useGSAP(() =>{
      gsap.fromTo(".tech-card" , {y: 50, opacity: 0}, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
        stagger: 0.2,
        scrollTrigger: {
            trigger: "#skills",
            start: "top center"
        }
      })
    })

  return (
    <div id='skisls' className='flex-center section-padding'>
      <div className='w-full h-full md:px-10 px-5'>
        <Title
        title="My Preferrd Tech Stack"
        sub="The skills I bring to the table"
        />

        <div className='tech-grid'>
            {techStackIcons.map((icon) =>(
                <div className='card-border tech-card overflow-hidden group xl:rounded-full rounded-lg' key={icon.name}>
                   <div className='tech-card-animated-bg' />
                   <div className='tech-card-content'>
                    <div className='tech-icon-wrapper'>
                        <TechModel model={icon} />

                    </div>

                    <div className='padding-x w-full '>
                      <p>  {icon.name}</p>

                    </div>

                   </div>
                </div>
            ))}


            {/* if i want to change the 3d model with normal images */}
            {/* {techStackImgs.map((icon) =>(
                <div className='card-border tech-card overflow-hidden group xl:rounded-full rounded-lg' key={icon.name}>
                   <div className='tech-card-animated-bg' />
                   <div className='tech-card-content'>
                    <div className='tech-icon-wrapper'>
                        <img src={icon.imgPath} alt="" />

                    </div>
                    <div className='padding-x w-full'>
                        <p>{icon.name}</p>

                    </div>

                   </div>
                </div>
            ))} */}

        </div>

      </div>
    </div>
  )
}

export default TechIcon