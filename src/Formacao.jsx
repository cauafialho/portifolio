import { Swiper, SwiperSlide } from "swiper/react";
import { ChevronsRight, ChevronsLeft } from "lucide-react";
import fundo from "./assets/fundo.png";
import programacao from "./assets/programacao.png";
import design from "./assets/graduation-hat.png";
import "swiper/css";
import { useEffect, useRef, useState } from "react";

export default function Links(){
    const swiperRef = useRef(null);
    const [swiper, setSwiper] = useState(0);

    useEffect(() => {
        if(swiper === 0){
            setLb0("bg-left-bottom");
            setLb1("bg-right-bottom");
        }else if(swiper === 1){
            setLb0("bg-right-bottom");
            setLb1("bg-left-bottom");
        }
    }, [swiper]);

    let [lb0, setLb0] = useState("bg-right-bottom");
    let [lb1, setLb1] = useState("bg-left-bottom");
    return(
        <div className="w-full  flex flex-col text-center  justify-center -translate-y-20 " id="formacao">
            <h1 className="text-5xl oswald underline decoration-green-600">Formação</h1>
            <br />
            <div className=" sm:-mx-10 flex justify-center items-center max-md:h-50      " style={{backgroundImage: `url(${fundo})`}}>
                <Swiper spaceBetween={1} slidesPerView={1} ref={swiperRef} onSwiper={(swiper) => (swiperRef.current = swiper)} onSlideChange={(swiper) => {setSwiper(swiper.activeIndex); }}>
                    <SwiperSlide >
                        <div className="flex w-full h-full ">
                            <div className="fixed w-full h-full bg-[#00000088] -z-10"></div>
                            
                            
                            <div className=" w-[40%] max-sm:w-[60%] flex flex-col justify-around text-left md:pl-10 pl-3 ">
                                
                                <div className="md:text-2xl text-sm">
                                    <h2 className="text-4xl max-md:text-xl font-bold mb-4 ">Técnico em Desenvolvimento e Análise de Sistemas</h2>
                                    <p className="text-gray-300 ">Proz Educação - 2024-2025</p>
                                    <a href="https://prozeducacao.com.br/" className="text-indigo-500 underline " target="_blank" rel="noopener noreferrer">
                                        https://prozeducacao.com.br
                                    </a>
                                </div>

                                <button className="bg-indigo-600 md:hover:bg-indigo-700 w-min  md:text-2xl text-sm text-white ml-2 md:py-2 md:px-4 px-2 py-1 rounded font-sans font-bold cursor-pointer whitespace-nowrap">
                                    Certificado em PDF
                                </button>
                            </div>

                            <div className="w-[60%] flex  pr-10  pl-4 items-center justify-end max-sm:w-[40%] max-md:h-50 h-full [clip-path:polygon(0_0,0%_100%,100%_100%,100%_-100%,0_100%)] bg-linear-to-r from-indigo-600/50 via-indigo-500/70 to-indigo-700">
                                <div className=" text-9xl  font-bold"><img className="w-90 invert " src={design} alt="" /></div>
                            </div>

                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="flex w-full h-full  ">
                            <div className="fixed w-full h-full bg-[#00000088] -z-10"></div>
                            
                            <div className=" w-[40%] max-sm:w-[60%] flex items-center justify-around text-left md:pl-10 pl-3 ">

                                <div className="md:text-2xl text-sm">
                                    <h2 className="text-4xl max-md:text-xl font-bold mb-4 ">Desenvolvimento Web Full Stack (Autodidata)  </h2>
                                    <p className="text-gray-300 ">foco em React, Node.js, SQL e PHP - 2024-Atual</p>
                                    <a href="https://github.com/cauafialho" className="text-green-500 underline " target="_blank" rel="noopener noreferrer">
                                        https://github.com/cauafialho
                                    </a>
                                </div>
                                
                            </div>
                            
                            <div className="w-[60%] flex  pr-10 pl-4 items-center justify-end max-sm:w-[40%] max-md:h-50 h-full [clip-path:polygon(0_0,0%_100%,100%_100%,100%_-100%,0_100%)] bg-linear-to-r from-green-600/50 via-green-500/70 to-green-700">
                                <div className=" text-9xl  font-bold"><img className="w-90 invert " src={programacao} alt="" /></div>
                            </div>

                        </div>
                    </SwiperSlide>
                </Swiper>

            </div>
            <div className="flex  gap-2 justify-center items-center">
                <div><ChevronsLeft size={40} onClick={() => { swiperRef.current?.slidePrev(); setSwiper(swiperRef.current?.activeIndex);}} /></div>
                <div className={`h-2 w-30 loading_bar ${lb0} rounded-2xl`}></div>
                <div className={`h-2 w-30 loading_bar ${lb1} rounded-2xl `}></div>
                <div><ChevronsRight size={40} onClick={() => { swiperRef.current?.slideNext(); setSwiper(swiperRef.current?.activeIndex); }}/></div>
            </div>
        </div>
    )
}