import { Mail, ArrowBigDown } from "lucide-react";
import Container from "./Container";
import { useEffect, useState } from "react";
// import ElectricBorder from './ElectricBorder'
const Home = () => {

  const [texte, setTexte]=useState('')
  const [index, setIndex]=useState(0)
   const textComplet='Sanchez Dev';
  useEffect(()=>{
   
   
    if(index <textComplet.length){
      const timeOut=setTimeout(() => {
        setTexte((texte)=>texte+textComplet[index]);
        setIndex((index)=>index+1)
      }, 900);
         return ()=> clearInterval(timeOut)
    }
  
  
  },[texte,index])
  
  
  return (
    <div className="relative mt-40 md:mt-60" >
      <div className="lg:pl-20 pl-7 md:pr-20 pr-7 mt-7 mb-16">
        <Container className="flex flex-col justify-center lg:flex-row-reverse gap-5" >
          <div>
            {/* <ElectricBorder
              color="#7df9ff"
              speed={1}
              chaos={0.5}
              thickness={2}
              style={{ borderRadius: 16 }}
            > */}
            <img
              src="home.jpg"
              className="w-2xl md:h-120  border-8 border-orange-500 rounded-full hover:scale-125 duration-150 ease-in transition "
              alt="mon image"
              
            />
            </div>
          <div className="flex flex-col backdrop-blur-3xl justify-center md:items-start items-center gap-5  bg-base-200 lg:pl-4 lg:pb-4 pl-2 pb-2">
            {/* </ElectricBorder> */}
             <h1 className="font-extrabold text-2xl md:text-4xl self-start ">
              Salut, <br />
              je suis <span className="text-orange-500 ">{texte}</span>
            </h1>
            <p className="md:self-start md:w-2xl  text-2xl font-roboto text-white hover:text-3xl transition duration-200 ease-out">
              Je suis developpeur web et mobile passionné et polyvalent avec une
              expérience assez significative dans le developpement front-end .
              Mon objectif est de créer des solutions informatiques innovantes
              et efficaces <span className="hidden md:block">qui répondent aux besoins des utilisateurs.</span>
            </p>
            <div className="flex space-x-4 w-full justify-center items-center ">
              <img
                src="react.svg"
                alt="react"
                className="md:w-10 md:h-10 rounded-full w-8 h-8 animate-bounce "
              />
              <img
                src="html.jpeg"
                alt="react"
                className="md:w-10 md:h-10 rounded-full w-8 h-8 animate-bounce hover:animate-none hidden md:block"
              />
              <img src="css.png" alt="css" className="md:w-10 md:h-10 rounded-full w-8 h-8 animate-bounce hover:animate-none md:block hidden"/>
              <img
                src="bootstrap.jpeg"
                alt=""
                className="md:w-10 md:h-10 rounded-full w-8 h-8 animate-bounce hover:animate-none"
              />
              <img
                src="javascript.png"
                alt="js"
                className="md:w-10 md:h-10 rounded-full w-8 h-8 animate-bounce hover:animate-none"
              />
              <img src="php.png" alt="php" className="w-10 h-10 rounded-full animate-bounce hover:animate-none md:block hidden" />
              <img
                src="tailwind.jpeg"
                alt="tcss"
                className="md:w-10 md:h-10 rounded-full w-8 h-8 animate-bounce hover:animate-none"
              />
            </div>
            <div className="md:w-auto flex flex-col md:flex-row items-center justify-between gap-4 w-full card-actions">
              <a
                className="btn font-bold bg-orange-500 text-neutral-950 w-full md:w-auto"
                href="#Contact"
              >
                Me Contacter <Mail />
              </a>
              <a
                className="btn font-bold bg-orange-600 text-neutral-950 w-full md:w-auto"
                href="#Projet"
              >
                Voir Mon Travail <ArrowBigDown />
              </a>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Home;
