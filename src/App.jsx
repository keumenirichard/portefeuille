// import toast from 'react-hot-toast';

import About from "./Components/About"
import Contact from "./Components/Contact"
import Footer from "./Components/Footer"
import Home from "./Components/Home"
import Navbar from "./Components/Navbar"
import Projet from "./Components/Projet"
import Skills from "./Components/Skills"

function App() {
  
  
  // const notify = () => toast('Here is your toast.');
  return (
    <div>
     {/* <input type="checkbox" value="synthwave" className="toggle theme-controller text-orange-500" />
      <div>
      <button onClick={notify}>Make me a toast</button>
    </div> */}
    <Navbar  open:open  />
    <Home/>
    {/* <div className="relative">
      <video src="bg-video.mp4" loop autoPlay muted className=" absolute -z-50 w-full h-full object-cover"></video>
   
    </div> */}
    <About/>
    <Projet/>
    <Contact/>
    <Skills/>
    <Footer/>
    </div>
  )
}

export default App
// import SplitText from "./SplitText";

// const handleAnimationComplete = () => {
//   console.log('All letters have animated!');
// };

// <SplitText
//   text="Hello, GSAP!"
//   className="text-2xl font-semibold text-center"
//   delay={100}
//   duration={0.6}
//   ease="power3.out"
//   splitType="chars"
//   from={{ opacity: 0, y: 40 }}
//   to={{ opacity: 1, y: 0 }}
//   threshold={0.1}
//   rootMargin="-100px"
//   textAlign="center"
//   onLetterAnimationComplete={handleAnimationComplete}
// />
// // Component inspired by Tom Miller from the GSAP community
// // https://codepen.io/creativeocean/pen/NPWLwJM

// import ScrambledText from './ScrambledText';
  
// <ScrambledText
//   className="scrambled-text-demo"
//   radius={100}
//   duration={1.2}
//   speed={0.5}
//   scrambleChars={.:}
// >
//   Lorem ipsum dolor sit amet consectetur adipisicing elit. 
//   Similique pariatur dignissimos porro eius quam doloremque 
//   et enim velit nobis maxime.
// </ScrambledText>




// import ProfileCard from './ProfileCard'
  
// <ProfileCard
//   name="Javi A. Torres"
//   title="Software Engineer"
//   handle="javicodes"
//   status="Online"
//   contactText="Contact Me"
//   avatarUrl="/path/to/avatar.jpg"
//   showUserInfo={true}
//   enableTilt={true}
//   enableMobileTilt={false}
//   onContactClick={() => console.log('Contact clicked')}
// />