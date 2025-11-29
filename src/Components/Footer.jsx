import { Facebook, Github, Instagram, Linkedin } from "lucide-react";
import Container from "./Container";

const Footer = () => {
  return (
    <div className="flex flex-col  bg-neutral text-neutral-content">
      <footer className="footer sm:footer-horizontal p-10">
        <aside>
          <img
            src="logo.jpg"
            alt=" mon logo"
            className="h-15 w-15  self-center rounded-xl"
          />
          <p>
            Sanchez Dev.
            <br />
            Nous déployons de multiples services dans le digital.
          </p>
        </aside>
        <nav>
          <h6 className="footer-title">Social</h6>
          <div className="grid grid-flow-col gap-4">
            <a href="">
              <Facebook />
            </a>
            <a href="">
              <Linkedin />
            </a>
            <a href="http://github.com/keumenirichard" target="_blank" rel="noopener noreferrer">
              <Github />
            </a>
            <a href="">
              <Instagram/>
            </a>

          </div>
        </nav>
      </footer>
      <hr className="ml-2 mr-2 md:ml-6 md:mr-6 pb-3"/>
      <p className="text-center mb-4">
        Copyright © {new Date().getFullYear()} - All right reserved by <span className="text-warning font-bold">Sanchez Dev</span>
      </p>
    </div>
  );
};

export default Footer;
