
import { Home, UserRound, Folder, BrainCircuit, ChevronLeft, X, GraduationCap } from 'lucide-react';

import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { useState, useEffect, use } from 'react';

import TiltedCard from './tiltedCard/TiltedCard.jsx';
import Projetos from './Projetos.jsx';
import Aprojeto from './Aprojeto.jsx';
import Formacao from './Formacao.jsx';
import Curriculo from './Curriculo.jsx';

function App() {
  const lorem = "Sou desenvolvedor full stack com foco em aplicações web, possuindo experiência com tecnologias como React, Node.js, SQL e PHP. Atuo na construção de interfaces funcionais, sistemas eficientes e soluções criativas, sempre priorizando código bem estruturado, desempenho e usabilidade.Recém-formado como Técnico em Desenvolvimento de Sistemas, mantenho uma evolução contínua por meio de estudos autodidatas e desenvolvimento de projetos práticos. Busco constantemente aprimorar minhas habilidades técnicas e entregar soluções robustas, escaláveis e alinhadas às boas práticas do desenvolvimento.";

  const [projetoClose, setProjetoClose] = useState(false);
  const [projetoOpen, setProjetoOpen] = useState(null);

  //variaveis para o scroll
  const [view, setView] = useState(false);
  const [previosScroll, setPreviosScroll] = useState(0);
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    addEventListener("scroll", () => {
      setScroll(window.scrollY);
      

      if (scroll >= previosScroll) {
        setView(false);
      } else {
        setView(true);
      }

      setPreviosScroll(scroll);

    });
  });

  useEffect(() => {
    if (projetoOpen != null) {
      setProjetoClose(true);
    } else {
      setProjetoClose(false);
    }
  }, [projetoOpen]);

  useEffect(() => {
    const handleesc = (event) => {
      if (event.key === 'Escape') {
        setProjetoOpen(null);
      }
    }

    window.addEventListener('keydown', handleesc);

    return () => {
      window.removeEventListener('keydown', handleesc);
    };
  }, [projetoClose]);





  return (
    <main className={`bg-contain bg-no-repeat w-full h-full flex transition-all duration-300`} style={{ backgroundImage: "url('https://res.cloudinary.com/drfspq8k5/image/upload/v1775339376/bg_portifolio_ry9l7h.png')" }}>
      <Aprojeto projetoClose={projetoClose} setProjetoOpen={setProjetoOpen} projetoOpen={projetoOpen} />

      <div onClick={() => { setProjetoOpen(null) }} className={`md:w-15 md:h-15 w-10 h-10 bg-[#ffffff] rounded-full top-22 right-10 max-md:right-1  fixed z-22 text-neutral-800 justify-center items-center font-bold border-4 border-neutral-900 transition-all duration-300 ${projetoOpen != null ? 'flex ' : ' translate-x-[-100vw]'}`} >
        <X width={50} height={50} className="cursor-pointer  " />
      </div>

      <div className={`fixed w-full z-10 ${view ? '' : '-translate-y-full'} transition-all duration-300`}>
        <nav className={`text-white flex list-none justify-around w-full h-20 p-3 bg-linear-to-r from-emerald-600/50 via-green-500/50 to-lime-700/50 `}>
          <li className='li'> <Home className='li-text' /> <a className='li-text max-md:hidden' href="#inicio">Inicio</a></li>
          <li className='li'>  <BrainCircuit className='li-text' absoluteStrokeWidth /> <a className='li-text max-md:hidden' href="#projetos">Habilidades e Projetos</a></li>
          <li className='li'> <GraduationCap className='li-text' absoluteStrokeWidth /> <a className='li-text max-md:hidden' href="#formacao">Formação</a></li>
          <li className='li'><UserRound className='li-text' absoluteStrokeWidth /> <a className='li-text max-md:hidden' href="#curriculo">Curriculo</a></li>
        </nav>
        <div className='w-full h-1 bg-linear-to-r from-emerald-600 via-green-500 to-lime-700'></div>
      </div>

      <div className={`bg-neutral-900 text-white w-[95%] rounded-2xl  max-sm:w-full mt-70 flex flex-col p-10 max-sm:p-1 gap-5 transition-all duration-300 ${projetoOpen != null ? 'blur-sm' : ''} `}>
        <div className="flex max-md:flex-col justify-between max-md:items-center  -translate-y-40">

          <TiltedCard
            imageSrc="https://res.cloudinary.com/drfspq8k5/image/upload/v1778013841/caua_gxqp23.jpg"
            altText="Cauã Fialho"
            captionText="Cauã Fialho"
            containerHeight="300px"
            containerWidth="300px"
            imageHeight="300px"
            imageWidth="300px"
            rotateAmplitude={30}
            scaleOnHover={1}
            showMobileWarning={false}
            showTooltip={false}
            displayOverlayContent={false}
            overlayContent={
              <p className="tilted-card-demo-text">
                Cauã Fialho
              </p>
            }
          />
          <div className='md:w-[74%] w-full h-full flex flex-col translate-y-8'>
            <h1 className='mb-5 md:text-9xl text-7xl oswald -tracking-tight underline underline-offset-8 decoration-green-600 max-md:text-center'>Cauã Fialho</h1>
            <div className='flex items-center w-full gap-y-1 gap-x-5  flex-wrap'>
              <p className='underline flex items-center decoration-green-600'><FaInstagram size={20} /><a href="https://www.instagram.com/cauafialhodev" target="_blank" rel="noopener noreferrer"> @cauafialhodev</a></p>
              <p className='underline flex items-center decoration-green-600'><FaGithub size={20} /><a href="https://www.github.com/cauafialho" target="_blank" rel="noopener noreferrer"> cauafialho</a></p>
              <p className='underline flex items-center decoration-green-600'><FaLinkedin size={20} /><a href="https://www.linkedin.com/in/cauafialho/" target="_blank" rel="noopener noreferrer">Cauã Fialho de Oliveira</a></p>
            </div>

            <br />
            <p className=' text-sm  text-justify'>
              {lorem}
            </p>
          </div>

        </div>
        <Projetos setProjetoClose={setProjetoClose} setProjetoOpen={setProjetoOpen} projetoOpen={projetoOpen} />

        <Formacao />
        <Curriculo />


      </div>

    </main>
  )
}

export default App
