import { useRef, useState } from "react";
import Title from "../components/Title";
import ContactExperice from "../components/ContactModel/ContactExperice";
import emailjs from "@emailjs/browser"

const Contact = () => {

    const formRef = useRef(null)

    const [formData, setFormData] = useState({
        name: '',
        email: "",
        message: ""
    })

    const handleChange = (e) =>{
        const {name, value} = e.target
        setFormData({
            ...formData,
            [name]: value
        })
    }

    const handleSubmit = async( e) =>{
        e.preventDefault()

        setLoading(true)
        try {
            await emailjs.sendForm(
                import.meta.env.VITE_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE,
                formRef.current,
                import.meta.env.VITE_EMAILJS_PUBLIC,
            )
             setFormData({name: "", email: "", message: ""})

            
        } catch (error) {
           console.log("Email js error" ,error) 
        } finally {
            setLoading(false)
        }


       
    }


  const [loading, setLoading] = useState(false);


  return (
    <section id="contact" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <Title
          title="Get in Touch – Let’s Connect"
          sub="💬 Have questions or ideas? Let’s talk! 🚀"
        />
        <div className="grid-12-cols mt-16">
          <div className="xl:col-span-5">
            <div className="flex-center card-border rounded-xl p-10">
              <form ref={formRef} onSubmit={handleSubmit} className="w-full flex flex-col gap-7">
                <div>
                  <label htmlFor="name">Your name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                   value={formData.name}
                   onChange={handleChange}
                    placeholder="What’s your good name?"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                   value={formData.email}
                   onChange={handleChange}
                    placeholder="What’s your email address?"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can I help you?"
                    rows="5"
                    required
                  />
                </div>

                <button type="submit">
                  <div className="cta-button group">
                    <div className="bg-circle" />
                    <p className="text">
                      {loading ? "Sending..." : "Send Message"}
                    </p>
                    <div className="arrow-wrapper">
                      <img src="/images/arrow-down.svg" alt="arrow" />
                    </div>
                  </div>
                </button>
              </form>
            </div>
          </div>


          {/* second */}
          <div className="xl:col-span-7 h-full">
            <div className="bg-[#cd7c2e] w-full h-full hover:cursor-grab rounded-3xl overflow-hidden">
              <ContactExperice />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;