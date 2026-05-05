import { Swiper, SwiperSlide } from "swiper/react";
import { ChevronLeft} from 'lucide-react';
import { useRef, useState } from 'react';
import fundo from "./assets/fundo-escuro.png";
import "swiper/css";

export default function Aprojeto({projetoClose, projetoOpen}) {

  // const para sistema de carrossel
  const swiperRef = useRef(null);
  const [swiper, setSwiper] = useState(null);

  //guarda tecnologias e cor do projeto aberto
  const tecnologias = projetoOpen != null ? projetoOpen.tech : [];
  const cor = projetoOpen != null ? projetoOpen.cor : 'green-600';

  return (
    <div className={`bg-[#1b1b1ba6] ${projetoClose ? 'block' : 'opacity-0 -translate-x-full blur-2xl'} transition-all duration-300 border-10 inset rounded-3xl border-[#0e0e0e] text-white w-[95%] h-[85%] mt-25 fixed z-1 overflow-y-auto overflow-x-hidden  `}>

      <div className="w-full flex max-md:flex-col p-5 justify-between">

        <div className="md:w-[49%] w-full">
          <div className=" flex h-auto object-cover items-center aspect-video">
            <ChevronLeft size={40} onClick={() => { swiperRef.current?.slidePrev(); setSwiper(swiperRef.current?.activeIndex); }} />
            <Swiper onSwiper={(swiper) => (swiperRef.current = swiper)} onSlideChange={(swiper) => {setSwiper(swiper.activeIndex); }} className={`w-full h-full border-8 rounded-2xl  `} style={{borderColor: cor}} spaceBetween={1} slidesPerView={1} >
              <SwiperSlide className="w-[90%] bg-contain bg-neutral-950 flex justify-center " style={{backgroundImage: `url(${fundo})`}} ><img className="w-full h-full object-contain"  src={projetoOpen != null ? projetoOpen.img : null} alt="" /></SwiperSlide>
              <SwiperSlide className="w-[90%] bg-contain bg-neutral-950" style={{backgroundImage: `url(${fundo})`}} ><iframe className=" h-full w-full " src={projetoOpen != null ? projetoOpen.vid :null} allowFullScreen></iframe></SwiperSlide>
              <SwiperSlide className="w-[90%] bg-contain bg-neutral-950 flex justify-center" style={{backgroundImage: `url(${fundo})`}} ><img className="w-full h-full object-contain"  src={projetoOpen != null ? projetoOpen.img2 : null} alt="" /></SwiperSlide>
              <SwiperSlide className="w-[90%] bg-contain bg-neutral-950 flex justify-center" style={{backgroundImage: `url(${fundo})`}} ><img className="w-full h-full object-contain"  src={projetoOpen != null ? projetoOpen.img3 : null} alt="" /></SwiperSlide>
            </Swiper>
            <ChevronLeft size={40} className="rotate-180" onClick={() => {swiperRef.current?.slideNext(); setSwiper(swiperRef.current?.activeIndex);}} />
          </div>

          <div className="flex justify-center w-full mt-4 ">
            <div className="flex gap-2">
              <div className={`h-3 w-3 border rounded-full border-white ${swiperRef.current?.activeIndex === 0 ? 'bg-white' : ''}`}></div>
              <div className={`h-3 w-3 border rounded-full border-white ${swiperRef.current?.activeIndex === 1 ? 'bg-white' : ''}`}></div>
              <div className={`h-3 w-3 border rounded-full border-white ${swiperRef.current?.activeIndex === 2 ? 'bg-white' : ''}`}></div>
              <div className={`h-3 w-3 border rounded-full border-white ${swiperRef.current?.activeIndex === 3 ? 'bg-white' : ''}`}></div>
            </div>
          </div>
        </div>

        <div className="md:w-[49%] w-full max-md:text-center">
          <h1 className="text-5xl oswald  underline decoration-green-600 underline-offset-8" style={{textDecorationColor:cor}}>{projetoOpen != null ? projetoOpen.nome : ''}</h1>
          <br />
            <div>
              <h2 className="text-4xl oswald mb-4">Tecnologias usadas:</h2>
              <div className=" ">{
                tecnologias.map((tecnologia, index) => (
                  <i key={index} className={`devicon-${tecnologia}-plain ml-2 text-5xl`}></i>
                ))
                
                }
              </div>
            </div>
            <br />
            <p className="text-md">Link de acesso: &nbsp;
              <a href={projetoOpen != null ? projetoOpen.link : ''} target="_blank" rel="noopener noreferrer" className="underline ">
                {projetoOpen != null ? projetoOpen.link : ''}
              </a>
            </p>
            <p className="text-md">Link do gitHub: &nbsp;
              <a href={projetoOpen != null ? projetoOpen.linkGithub : ''} target="_blank" rel="noopener noreferrer" className="underline ">
                {projetoOpen != null ? projetoOpen.linkGithub : ''}
              </a>
            </p>
        </div>
        

        
      </div>
      <div className="p-5 overflow-x-auto">
        <div className="text-center"><h1 className="text-4xl oswald mb-4 ">Descrição</h1><p>{projetoOpen != null ? projetoOpen.descricao : ''}</p></div>
        <br />
        <div className="text-center"><h1 className="text-4xl oswald mb-4 ">Problema</h1><p>{projetoOpen != null ? projetoOpen.problema : ''}</p></div>
        <br />
        <div className="text-center"><h1 className="text-4xl oswald mb-4 ">Solução</h1><p>{projetoOpen != null ? projetoOpen.solucao : ''}</p></div>
        <br/><br />

        <div className="flex max-md:flex-col ">
          <div className=" border-r md:w-[33%] w-full max-md:mb-5">
            <h1 className="text-4xl oswald mb-4 md:text-center text-left ">Funcionalidades</h1>
            <ul className="">
              {
                projetoOpen != null ? projetoOpen.funcionalidades.map((funcionalidade, index) => (
                  <li key={index} className="md:text-center text-left"><p>● {funcionalidade}</p></li>
                )) : ''
              }
            </ul>
          </div>

          <div className="border-r md:w-[33%] w-full max-md:mb-5">
            <h1 className="text-4xl oswald max-md:mb-4  text-center ">Desafios</h1>
            <ul className="">
              {
                projetoOpen != null ? projetoOpen.desafios.map((desafio, index) => (
                  <li key={index} className="text-center "><p>● {desafio}</p></li>
                )) : ''
              }
            </ul>
          </div>
          <div className="border-r md:w-[33%] w-full max-md:mb-5">
            <h1 className="text-4xl oswald mb-4 md:text-center ">Aprendizado</h1>
            <ul className="">
              {
                projetoOpen != null ? projetoOpen.aprendizados.map((aprendizado, index) => (
                  <li key={index} className="md:text-center  "><p>● {aprendizado}</p></li>
                )) : ''
              }
            </ul>
          </div>
          
        </div>

      </div>

    </div>
  )
}