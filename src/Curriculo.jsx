import fundo from "./assets/fundo-pc.png";
import fundo2 from "./assets/fundo.png";
import curriculopdf from "./assets/curriculo.pdf";
import curriculopng from "./assets/curriculo.png";

export default function Curriculo() {
    return (
        <div className="w-full  flex flex-col text-center  justify-center -translate-y-20 " id="curriculo">
            <h1 className="text-5xl oswald underline decoration-green-600 mb-10">Curriculo</h1>

            <div className="h-150 max-md:h-70 w-full md:bg-contain  bg-cover bg-no-repeat  " style={{backgroundImage: `url(${fundo})`, }} >
                <div className="h-full w-full flex p-4 relative z-20 gap-x-4">
                    <div className=" w-full h-full  flex flex-col ">
                        <h1 className="text-white font-bold md:text-4xl text-2xl oswald text-left">Curriculo para mais informações</h1>
                        <a href={curriculopdf} target="_blank" rel="noopener noreferrer" className="mt-[38%] bg-green-600 md:hover:bg-green-700 w-min  md:text-2xl text-sm text-white   md:px-4 px-2 py-1 rounded font-sans font-bold cursor-pointer whitespace-nowrap">
                            Curriculo em PDF
                        </a>
                    </div>
                    <div className=" w-full h-full  object-contain overflow-y-scroll">
                        <img src={curriculopng} alt="Curriculum" />
                    </div>
                </div>
                <div
                    className="w-full h-150 max-md:h-70 top-22 fixed bg-center z-10
                    mask-[linear-gradient(to_left,black,transparent)]
                    [-webkit-mask-image:linear-gradient(to_left,black,transparent)]" style={{ backgroundImage: `url(${fundo2})` }} 
                >
                </div>

            </div>

        </div>
    )
}