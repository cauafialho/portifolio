import { useEffect, useRef, useState } from "react";

export default function Projetos({ setProjetoOpen}) {

const habilidades = [
    {
        nome: "HTML5",
        icone: "devicon-html5-plain"
    },
    {
        nome: "CSS3",
        icone: "devicon-css3-plain"
    },
    {
        nome: "JavaScript",
        icone: "devicon-javascript-plain"
    },
    {
        nome: "React",
        icone: "devicon-react-plain"
    },
    {
        nome: "Tailwind",
        icone: "devicon-tailwindcss-plain"
    },
    {
        nome: "PHP",
        icone: "devicon-php-plain"
    },
    {
        nome: "MySQL",
        icone: "devicon-mysql-plain"
    },
    {
        nome: "Git",
        icone: "devicon-git-plain"
    },
    {
        nome: "GitHub",
        icone: "devicon-github-plain"
    }
]

const projetos = [
    {
        id:"0001",
        date: "2025-6",
        nome: "Apresentação PHP",
        descricao: "Este projeto foi desenvolvido com o objetivo de apresentar a linguagem PHP, abordando sua história e principais características. O design foi inspirado em portais de notícias tradicionais, buscando transmitir familiaridade e organização na apresentação do conteúdo.",
        link: "http://cauafialho.free.nf/projetos/infophp",
        linkGithub: "https://github.com/cauafialho/phpzzz",
        vid: "https://www.youtube.com/embed/Vonq_qnjq8U",
        img: "https://res.cloudinary.com/drfspq8k5/image/upload/v1775566353/Captura_de_Tela_239_clhnqn.png",
        img2: "https://res.cloudinary.com/drfspq8k5/image/upload/v1775566346/Captura_de_Tela_240_f2pgms.png",
        img3: "https://res.cloudinary.com/drfspq8k5/image/upload/v1775566380/Captura_de_Tela_241_rf13e6.png",
        tech: ["html5", "css3", "javascript", "react", "tailwindcss"],
        problema: "Esse trabalho foi feito com o único objetivo de apresentar o PHP, então o problema era simplesmente criar um site que falasse sobre a linguagem, sem nenhuma funcionalidade específica.",
        solucao: "A solução para esse problema foi criar um site simples, com um design limpo e moderno, utilizando as tecnologias HTML, CSS e JavaScript para criar uma experiência agradável para o usuário.",
        funcionalidades: ["Mudança de tema claro e escuro", "Botões de navegação", "Easter egg do som de elefante ao clicar no logo", "desaparecimento e reaparecimento da navBar com animação"],
        desafios: ["Problema com a organização dos elementos", "problema com o sistema de desaparecimento e reaparecimento da navBar"],
        aprendizados: ["Sistema de tema claro e escuro", "Sistema de botões de navegação", "Sistema de desaparecimento e reaparecimento da navBar com animação"],
        cor: "#4f63cc"
    },
    {
        id:"0002",
        date: "2026-04",
        nome: "Comic Cosmic Rays",
        descricao: "Este projeto consiste na concepção de um site dedicado a histórias em quadrinhos, com foco em narrativas de super-heróis, como X-Men e Avengers. Seu principal objetivo é promover a divulgação desse universo e incentivar o interesse do público pela leitura de quadrinhos, contribuindo para a formação e o engajamento de novos leitores, bem como para o fortalecimento da comunidade de fãs.",
        link: "https://cauafialho.free.nf/projetos/comic-cosmic-rays/",
        linkGithub: "https://www.github.com/cauafialho/comics-cosmic-rays",
        vid: "https://www.youtube.com/embed/tpllba96vko",
        img: "https://res.cloudinary.com/drfspq8k5/image/upload/v1776727909/Captura_de_Tela_244_nuor9t.png",
        img2: "https://res.cloudinary.com/drfspq8k5/image/upload/v1776721470/Screenshot_20260420_181329_Chrome-COLLAGE_hujkj9.jpg",
        img3: "https://res.cloudinary.com/drfspq8k5/image/upload/v1776727740/Captura_de_tela_2026-04-17_214148_gthetw.png",
        tech: ["html5", "css3", "javascript", "react", "tailwindcss", "git", "github"],
        problema: "O mercado de histórias em quadrinhos no Brasil ainda é pouco conhecido, e há dificuldade tanto em identificar obras de qualidade quanto em encontrar canais confiáveis para sua aquisição.",
        solucao: "Criar um site que promova a divulgação dessas obras, sendo elas acessíveis aos leitores de qualquer lugar do mundo.",
        funcionalidades: ["Animação de entrada", "navbar ", "links dinamicos"],
        desafios: ["enquadramento das imagens", "dimensionamento de elementos", "dimensionamento de imagens do carrosel"],
        aprendizados: ["sistema de carrosel", "dimensionamento de imagens com position:absolute ", "animação de entrada"],
        cor: "#0c1285"
    },
        {
        id:"0003",
        date: "2025-01",
        nome: "Cadastro de Livros",
        descricao: "Esse sistema tem o objetivo de receber dados de um livro e ser gravado em um arquivo json para posteriormente ser armazenado em um banco de dados.",
        link: "https://cauafialho.free.nf/projetos/comic-cosmic-rays/",
        linkGithub: "https://www.github.com/cauafialho/comics-cosmic-rays",
        vid: "https://www.youtube.com/embed/lJzFiThCIU8",
        img: "https://res.cloudinary.com/drfspq8k5/image/upload/v1776735815/Design_sem_nome_32_wxsrub.png",
        img2: "https://res.cloudinary.com/drfspq8k5/image/upload/v1776732303/Captura_de_Tela_245_sbpqg3.png",
        img3: "https://res.cloudinary.com/drfspq8k5/image/upload/v1776732305/Captura_de_tela_2026-04-20_214428_vz4qtt.png",
        tech: ["html5", "css3", "javascript"],
        problema: "Um antigo projeto necessitava de um sistema para receber dados de um livro para posteriormente ser armazenado em um banco de dados.",
        solucao: "Criar um sistema para receber dados de um livro e ser gravado em um arquivo json para posteriormente ser armazenado em um banco de dados.",
        funcionalidades: ["download das informaçoes do livro em json", "cadastro de livro", "recebimento de imagem com previsualização"],
        desafios: ["sistema de previsualização", "formulário claro e autoexplicativo"],
        aprendizados: ["criação de formulários", "manipulação de json", "sistema de recebimento de imagem com previsualização", "criação de download de json"],
        cor: "#b8b8b8"
    },
]

const ref = useRef();
const [visivel, setVisivel] = useState(false);


useEffect(() => {

const observer = new IntersectionObserver(
    ([entry]) => {
    setVisivel(entry.isIntersecting);
    },
    {
    threshold: 0.1,
    }
);

if (ref.current) observer.observe(ref.current);

return () => observer.disconnect();
}, []);

return (
    <>
        <div id="projetos" className={`bg-neutral-900  text-justify text-sm transition-all duration-600 -translate-y-30 ${visivel ? "opacity-100" : "opacity-0 -translate-x-20"}`} ref={ref}>
            <h1 className="text-5xl oswald text-center underline decoration-green-600 underline-offset-8">Projetos</h1>
            <br />

            <div className="w-full flex gap-2 overflow-x-auto  scrollbar p-2 pt-10">
                <br />
                {habilidades.map((habilidade, index) => (
                    <div key={index} className="flex flex-col w-min p-4 items-center gap-2 h-30 border border-[#e0e0e0] rounded-2xl transition-all duration-300 hover:-translate-y-5 ">
                        <i className={`${habilidade.icone} text-6xl `}></i>
                        <p className="font-bold">{habilidade.nome}</p>
                    </div>    
                ))}
                <br />
            </div>
            <br />
            <div className="w-full h-120 max-md:h-min  border-2 border-[#e0e0e0] rounded-2xl p-3 gap-1 gap-y-4   flex flex-wrap ">
                {projetos.map((projeto, index) => (
                    <div onClick={() => { setProjetoOpen(projeto)}} key={index} className="w-50 h-min   max-sm:w-[48%]  flex flex-col border border-[#e0e0e0] rounded-2xl transition-all duration-300 hover:-translate-y-4 z-99">
                        <div className="  h-max aspect-video  object-cover rounded-2xl"><img className="w-full h-full rounded-2xl" src={projeto.img} alt="" /></div>
                        <div className="p-2"><h2 className="md:text-2xl oswald text-center">{projeto.nome}</h2></div>
                    </div>
                ))}
            </div>
        </div>
    </>
)
}   