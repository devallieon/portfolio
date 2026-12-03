import {useState} from 'react'
import '../styles/hero.css';
export default function Hero(){
  const[isFlipped, setIsFlipped] = useState(false)
  const handleDoubleClick = () => {
    setIsFlipped(!isFlipped);
  };
  
  return(
  <main className="container">
      <p className="saudacao">
        <span className="codestrela"><b>✦</b></span> OI! EU SOU O
      </p>
      
      <h1 className="typewriter">
        <span className="typewriter-color-name">ALEXSANDRO </span>B.N.F :]!
      </h1>

      <div className="glitch-capsula">
        <h2 className="glitch-titulo" data-text="DESENVOLVEDOR FULL-STACK">
          <span>DESENVOLVEDOR<span className="title-text-grifado"><br />FULL-STACK</span></span>
        </h2>
      </div>

      <section id="perfil" className="meuperfil">
        <p className="biografia-intro">
          Transformando ideias em código real: de interfaces responsivas e SEO no Front-End com React a APIs, bancos de dados, Python e Node.js no Back-End. Conciliando Estudos e Faculdade com foco em código limpo e curiosidade constante ∞.
        </p>
        
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            <span>Projetos</span>
            <span className="btn-icon"> →</span>
          </a>
          <a href="/curriculo.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <span className="btn-icon">&gt;_</span>
            <span>Currículo</span>
          </a>
        </div>

        <a href="#myphoto-card" className="seta-scroll">↡</a>

        <div className="profile-container" id="myphoto-card" onDoubleClick={handleDoubleClick}>
          <div className={`foto-card ${isFlipped ? 'flipped' : ''}`}>
            <div className="foto-card-inner">
              <div className="foto-card-front">
                <img src="src/assets/imgs/myphoto.png" alt="Minha Foto Alexsandro" className="fotoavatar" />
              </div>
              <div className="foto-card-back">
                <img src="src/assets/imgs/photocodingcatone.png" alt="Foto de um Gato Programador" className="fotoavatar" />
              </div>
            </div>
          </div>
        </div>
        <div className="phase-text">
          <p><em>"É importante tirar sabedoria de muitos lugares diferentes. Se você tirar de apenas um lugar, ela se torna rígida e obsoleta. Entender os outros... vai te ajudar a se tornar completo.”</em></p>
        </div>
      </section>
   </main>
  )
}