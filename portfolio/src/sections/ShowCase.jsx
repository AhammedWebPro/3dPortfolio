import React, { use, useRef } from 'react'
import { gsap } from 'gsap/gsap-core'
import { ScrollTrigger } from 'gsap/all'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)



const ShowCase = () => {

    const sectionRef = useRef(null)

    const project1Ref = useRef(null)
    const project2Ref = useRef(null)
    const project3Ref = useRef(null)



    // this is fade in effect for each project card
   useGSAP(() =>{
     
     const projects = [project1Ref.current, project2Ref.current, project3Ref.current]

    projects.forEach((card, index) =>(
        gsap.fromTo(
            card,
            {
                y:50,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.3 * (index + 1),
                scrollTrigger: {
                    trigger: card,
                    start: "top bottom -=100",
                }
            }
        )
    ))

   })


    // this is fade in effect for the whole section

    useGSAP(() =>{
      gsap.fromTo(sectionRef.current,
         {opacity: 0},
         {opacity: 1, duration: 1.5}
         )
    }, [])

  return (
    <section ref={sectionRef} id='work' className='app-showcase'>
        <div className='w-full'>
            <div className='showcaselayout'>

                {/* left side */}
                <div ref={project1Ref} className='first-project-wrapper'>
                    <div className='image-wrapper'>
                        <img src="/images/project1.png" alt="projext image" />
                    </div>

                    <div className='text-content'>
                        <h2>On-Demand Rides Made Simple with a powerful, user-freindly app called Ride</h2>
                       <p className='text-white-50 md:text-xl'>
                        An app built with react native, expo, & taildwind css for a fast, user-freindly experience.
                       </p>
                    </div>
                </div>


                {/* rifht side */}
                <div className='project-list-wrapper overflow-hidden'>
                    {/* first project */}
                    <div ref={project2Ref} className='project'>
                        <div className='image-wrapper bg-[#ffefdb]'>
                           <img src="/images/project2.png" alt="library management" />
                        </div>

                        <h2>Library Mangement Platform</h2>

                    </div>

                    {/* second projdect */}
                    <div ref={project3Ref} className='project'>
                        <div className='image-wrapper bg-[#ffe7eb]'>
                           <img src="/images/project3.png" alt="yc directory" />
                        </div>

                        <h2>YC Directory management</h2>

                    </div>

                </div>

            </div>

        </div>
    </section>
  )
}

export default ShowCase