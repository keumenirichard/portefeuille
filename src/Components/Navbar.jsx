import { useState } from "react";
import Container from "./Container";
import { MenuIcon, XIcon } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [checked, setCheck] = useState(true);
  const [theme, setTheme] = useState("dark");
  const changeTheme = () => {
    setCheck(!checked);
    if (checked) {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  };
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div
      className="p-2  shadow-black shadow backdrop-blur-3xl z-50 fixed w-full top-0"
      data-theme={theme}
    >
      <Container className="flex justify-between items-center ">
        <div className="flex w-full items-center lg:max-w-fit">
          <img
            src="logo.jpg"
            alt=" mon logo"
            className="h-15 w-15  self-center rounded-xl"
          />
        </div>

        <div className="flex p-1.5 rounded text-blue-700 bg-neutral-300 mr-3 md:hidden">
          <MenuIcon onClick={handleOpen} />
        </div>
        <nav className="flex justify-center items-center space-x-2">
          <div className="hidden md:block w-2xl">
            <ul className="flex justify-between items-center w-full gap-12">
              <li>
                <a href="#" className="font-bold animate-ping text-warning">
                  Home
                </a>
              </li>
              <li>
                <a href="#About" className="font-bold">
                  About
                </a>
              </li>
              <li>
                <a href="#Projet" className="font-bold ">
                  Projets
                </a>
              </li>
              <li>
                <a href="#Skill" className="font-bold">
                  Skills
                </a>
              </li>
              <li>
                <a href="#Contact" className="font-bold ">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <input
            type="checkbox"
            value="synthwave"
            className="toggle theme-controller "
            onChange={changeTheme}
          />

          {open && (
            <div className="z-[1000] absolute left-0 top-0  flex-col items-center md:hidden w-full bg-gray-900 pt-7 pb-7">
              <div className="  flex flex-col items-center w-full">
                 <img
                    src="logo.jpg"
                    alt=" mon logo"
                    className="h-12 w-12 p-1.5 self-center rounded-xl absolute left-3 top-3"
                  />
                <XIcon
                  className="absolute right-3 w-12 h-12 top-3 text-amber-700"
                  onClick={handleClose}
                />
                <ul className="flex flex-col items-center space-y-6 w-full text-center p-5">
                 
                  <li className="border-b-2 border-amber-700 divide-y-2 divide-amber-700 w-full">
                    <a href="#" className="font-extrabold text-warning ">
                      Home
                    </a>
                  </li>
                  <li className="border-b-2 text-amber-700 border-amber-700 divide-amber-700 w-full">
                    <a href="#About" className="font-extrabold">
                      About
                    </a>
                  </li>
                  <li className="border-b-2 text-amber-700 border-amber-700 divide-amber-700 w-full">
                    <a href="#Projet" className="font-extrabold">
                      Projets
                    </a>
                  </li>
                  <li className="border-b-2 border-amber-700 text-amber-700 divide-amber-700 w-full">
                    <a href="#Skill" className="font-extrabold ">
                      Skills
                    </a>
                  </li>
                  <li className="border-b-2 border-amber-700 text-amber-700 divide-amber-700 w-full">
                    <a href="#Contact" className="font-extrabold  ">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </nav>
      </Container>
    </div>
  );
};

export default Navbar;
