import Container from "./Container";
import { Video, Github } from "lucide-react";
const Projets = [
  {
    source: "portfolio.png",
    id: 1,
    description:
      "Mon tout premier portfolio que j'ai réalisé comme un site vitrine...",
    technologies: ["HTML", "CSS", "JavaScript"],
    title: "PORTFOLIO",
  },
  {
    source: "todoapp.png",
    id: 2,
    description:
      "Une application de gestion des taches de l'utilisateur... ",
    technologies: ["HTML", "CSS", "React"],
    title: "TODOAPP",
  },
  {
    source: "lecteur.png",
    id: 3,
    description: "Un lecteur de music réalisé avec un custom hook  très fonctionnel avec un super design...",
    technologies: ["HTML", "CSS", "React"],
    title: "MUSIC PLAYER",
  },
  {
    source: "noel.png",
    id: 4,
    description: "Un site vitrine de noèl assez complet pour un shopping et adapté aux écrans...",
    technologies: ["HTML", "CSS", "React"],
    title: "SITE VITRINE ",
  },
];
const Projet = () => {
  return (
    <div className="flex flex-col justify-center items-center mt-7 pt-7" id="Projet">
      <h1 className="font-extrabold text-white md:text-3xl">MES PROJETS</h1>
      <Container className="mt-4">
        <div className="grid lg:grid-cols-2 grid-cols-1 place-items-center pl-10 pr-10 lg:pl-60 lg:pr-60 gap-5">
          {Projets.map((projet) => (
            <div
              key={projet.id}
              className="p-2.5  md:w-72 shadow-xl shadow-gray-600 rounded-2xl space-y-2
               bg-neutral-950 flex flex-col justify-center items-center 
               w-full md:transition md:hover:scale-200 md:duration-100 md:ease-in"
            >
              <img
                src={projet.source}
                alt={projet.title}
                className="w-full h-52"
              />
              <div className="w-full flex flex-col justify-center items-start gap-2">
                <h1 className="font-bold text-amber-600">{projet.title}</h1>
                <p>{projet.description}</p>
              </div>
              <div className="space-x-1.5">
                {projet.technologies.map((tech, index) => (
                  <span className="badge badge-warning" key={index}>
                    {tech}
                  </span>
                ))}
              </div>
              <div className="space-x-1.5">
                <a href="" className="btn btn-secondary">
                  Demo <Video />
                </a>
                <a href="http://github.com/keumenirichard" target="_blank" rel="noopener noreferrer" className="btn btn-info">
                  <Github />
                </a>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Projet;
