import Container from "./Container";

const Skills = () => {
  return (
    <div className="flex flex-col items-center space-y-6 mt-12" id="Skill">
      <h1 className="font-extrabold text-white md:text-3xl">MES COMPETENCES</h1>
      <Container className="flex flex-col justify-center items-center space-y-4 md:pl-20 md:pr-20 font-merriweather">
        <div className="w-full">
          <div className="flex justify-between items-center text-green-700">
            <h2>HTML</h2>
            <h2>85%</h2>
          </div>
          <progress
            className="progress progress-success w-full"
            value="85"
            max="100"
          ></progress>
        </div>
        <div className="w-full text-amber-700">
          <div className="flex justify-between items-center">
            <h2>CSS</h2>
            <h2>80%</h2>
          </div>
          <progress
            className="progress progress-neutral w-full"
            value="80"
            max="100"
          ></progress>
        </div>
        <div className="w-full">
          <div className="flex justify-between items-center text-info">
            <h2>JAVASCRIPT</h2>
            <h2>60%</h2>
          </div>
          <progress
            className="progress progress-warning w-full"
            value="60"
            max="100"
          ></progress>
        </div>
        <div className="w-full">
          <div className="flex justify-between items-center text-fuchsia-700">
            <h2>TAILWIND</h2>
            <h2>75%</h2>
          </div>
          <progress
            className="progress progress-info w-full"
            value="75"
            max="100"
          ></progress>
        </div>
        <div className="w-full">
          <div className="flex justify-between items-center text-blue-700">
            <h2>REACT</h2>
            <h2>40%</h2>
          </div>
          <progress
            className="progress progress-primary w-full"
            value="40"
            max="100"
          ></progress>
        </div>
        <div className="w-full">
          <div className="flex justify-between items-center text-red-700">
            <h2>PYTHON+DJANGO</h2>
            <h2>10%</h2>
          </div>
          <progress
            className="progress progress-error w-full"
            value="10"
            max="100"
          ></progress>
        </div>
      </Container>
    </div>
  );
};

export default Skills;
