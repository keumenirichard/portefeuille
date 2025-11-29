import { Database, CodeXml, Paintbrush} from "lucide-react";

import Container from "./Container";
const About = () => {
  return (
    <div className="flex flex-col justify-center space-y-4 items-center mt-4 pt-7 pb-5" id="About" data-theme="luxury">
      <h1 className="font-extrabold text-white md:text-3xl">A PROPOS</h1>
      <Container className="flex flex-col justify-center gap-6 md:flex-row font-roboto">
        <div>
          <img
            src="about.jpg"
            alt=""
            className="w-80 h-80 md:w-75 md:rounded-l-3xl rounded-t-3xl md:rounded-t-none"
          />
        </div>
        <div className="space-y-2">
          <div className=" shadow-2xl shadow-blue-950 p-3 flex items-center gap-2">
            <CodeXml className="text-orange-700 w-10 h-10"/>
            <div>
              <h2 className="font-bold  text-purple-50">Developpement Frontend</h2>
              <p>Je suis developpeur frontend avec une expérience assez significative.</p>
            </div>
          </div>
          <div className=" shadow-2xl shadow-blue-950 p-3 flex items-center gap-2">
              <Database className="text-orange-700 w-10 h-10"/>
            <div>
              <h2 className="font-bold  text-purple-50">Developpement Backend</h2>
              <p>Je suis developpeur backend pas très expérimenté.</p>
            </div>
          </div>
          <div className=" shadow-2xl shadow-blue-950 p-3 flex items-center gap-2">
           <Paintbrush color="orange " className="w-10 h-10 "/>
            <div>
              <h2 className="font-bold text-purple-50">Passionné par l'UI/UX</h2>
              <p>Je suis très actif dans la conception des interfaces.</p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default About;
