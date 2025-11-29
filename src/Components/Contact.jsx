import {  MapPin , Mail, Phone } from "lucide-react"
import Container from "./Container"
import { useState } from "react"


const Contact = () => {
  const [name, setName]=useState('')
  const [email, setEmail]=useState('')
  const [message, setMessage]=useState('')
  const [subject, setSubject]=useState('')
  // const handleSubmit=()=>{
  //   axios.post('http://localhost:8000/inscription/',{
  //     name,
  //     email,
  //     subject,
  //     message

  //   })
  //   .then(response=>{
  //     console.log(response);

  //   })
  //   .catch(error=>{
  //     console.error(error)
  //   })
  // }
  return (
    <div className="flex flex-col pt-7" data-theme="forest" id="Contact">
        <h1 className="text-center font-extrabold text-white md:text-3xl">CONTACTEZ-MOI</h1>
       <Container className='pl-7 pr-7 space-y-7'>
        
        <p className="text-center">Have a project in mind or want to discuss potential opportunities? Feel free to reach out!</p>
        <div className="grid md:grid-cols-2 gap-20 grid-cols-1">
            <div className="space-y-5">
                <h6 className="font-bold text-2xl">Contact Information</h6>
                <div>
                  <div className="flex space-x-3"><Mail className="self-center text-orange-700"/> <li className="list-none"> <strong>Email</strong> <br/>keumenialbertini5@gmail.com</li></div>
                   <div className="flex space-x-3"><Phone className="self-center  text-orange-700"/> <li className="list-none"><strong>Phone</strong> <br/>+(237) 653 451 200</li></div>
                    <div className="flex space-x-3"><MapPin className="self-center  text-orange-700" /> <li className="list-none"><strong>Location</strong> <br/>Bp Cité, Douala</li>
                </div> 
                </div>
                <hr/>
                <div className="mt-5">
                  <img src="localisation.png" alt="lieu" className="w-full h-90"/>
                </div>
            </div>
             <div className="flex flex-col space-y-4 ">
                <h6 className="font-bold text-2xl">Send Me a Message</h6>
                <form action="" className="form space-y-4">
                    <p className="space-y-2">
                      <label htmlFor="name" className="label">Your Name</label><br/>
                       <input value={name} onChange={(e)=>setName(e.target.value)} type="text" id="name" placeholder="Albertini" className="input w-full"/>
                    </p>
                    <p className="space-y-2">
                    <label htmlFor="email" className="label">Your Email</label>
                    <input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" id="email" placeholder="email@google.com" className="input w-full"/>
                    </p>
                    <p className="space-y-2">
                     <label htmlFor="subject" className="label">Subject</label><br/>
                    <input value={subject} onChange={(e)=>setSubject(e.target.value)} type="text" id="subject"placeholder="your subject" className="input w-full"/>
                    </p>
                    <label htmlFor="message" className="label">Message</label><br/>
                    <textarea value={message} onChange={(e)=>setMessage(e.target.value)} name="message" id="message" rows="5" placeholder="send me a message..." className="border-2 w-full rounded-2xl border-b-neutral-400 p-3" ></textarea><br/>
                    <button  className="w-full btn btn-warning font-bold" type="submit" title="Envoyer">Send Message</button>
                </form>
             </div>
             </div>
       </Container>
    </div>
  )
}

export default Contact