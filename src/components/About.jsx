
import { useEffect, useRef, useState } from 'react';
import '../styles/about.css';
const dateofBirth = new Date(2005, 11, 7);
function getAge() {
  const toDays = new Date();
  let age = toDays.getFullYear() - dateofBirth.getFullYear();
  const newAge =
    toDays.getMonth() > dateofBirth.getMonth()
(toDays.getMonth() === dateofBirth.getMonth() &&
      toDays.getDate() >= dateofBirth.getDate());
  if (!newAge) age--;
  return age;
}
export default function About() {
  const [cups, setCups] = useState(0);
  const coffeeRef = useRef(null);
  useEffect(() => {
    const el = coffeeRef.current;
    if (!el) return;
    const handleClick = (e) => {
      setCups((d) => d + 1);
      const pop = document.createElement('div');
      pop.innerText = `+1 ☕ (${cups + 1}x)`;
      pop.style.cssText = `position:absolute;left:${e.pageX}px;top:${e.pageY - 20}px;color:#6f4e47;font-weight:bold;font-size:14px;pointer-events:none;transition:all .8s ease-out;`;
      document.body.appendChild(pop);
      requestAnimationFrame(() => {
        pop.style.transform = 'translateY(-30px)';
        pop.style.opacity = '0';
      });
      setTimeout(() => pop.remove(), 800);
    };
    el.addEventListener('click', handleClick);
    return () => el.removeEventListener('click', handleClick);
  }, [cups]);
  const myAge = getAge();
  return (
    <section id="about-me" className="section-aboutme">
      <span data-i18n="codecomment.aboutme" className="code-comment">/_ Quem está por trás do codigo ? _/</span>
      <h2 data-i18n="bio.title" className="biografia"><span className="grifado-title">01.</span> SOBRE MIM.</h2>
      <p data-i18n="bio.subtext">Oi, meu nome é <b className="negrito-nome" id="negrito01">Alexsandro Barbosa</b>, tenho <span className="idadebdy">{myAge}</span> anos, sou nascido e criado na região <a href="https://maps.app.goo.gl/t7R3gdHcA4NE7vRA7" className="biografia" target="_blank" rel="noopener noreferrer"><b>Oeste de São Paulo, Brasil 🇧🇷</b></a>. <b className="grifado">Desenvolvedor Full-Stack</b> & <b className="grifado">Analista de Sistemas</b> autodidata, minha jornada e primeiro contato mais significativo com a tecnologia começou durante o ensino médio, quando tive a oportunidade de cursar uma formação curricular complementar com diversos conteúdos do universo tecnológico. O contato com esse ambiente despertou meu interesse e me levou a buscar, por iniciativa própria, novos conhecimentos e desafios.</p>
      <p data-i18n="bio.subtextwo" className="biografia">Em meio ao meu tempo livre, dedico-me aos conceitos aprofundados e introdutórios de <b className="grifado">Back-End</b> e <b className="grifado">Computação em Nuvem</b>, complementando com estudos em idiomas, como <b className="grifado">Inglês</b> e <b className="grifado">Espanhol</b>.</p>
      <p data-i18n="bio.subtexthree">Com <b className="grifado">curiosidade</b> como motor, <b className="grifado">código</b> como ferramenta e muito <span id="coffee-estereggs" ref={coffeeRef}><b className="grifado">café</b></span> como combustível, procuro estudar e desenvolver meu próprio <b className="grifado">Assistente Pessoal</b>. O meu objetivo é transformá-lo em um <b className="grifado">sistema inteligente</b>, conectado à <b className="grifado">Nuvem</b> e totalmente <b className="negrito">Autônomo</b> com <b className="grifado">Machine Learning</b>.</p>
    </section>
  );
}