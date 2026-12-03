import '../styles/header.css'
export default function Header(){
  return(
      <header className="header-top">
    <div className="backdrop"></div>
        <div className="header-inner">
            <span className="logo-nome">
            <a href="#">&gt;_ALEXSANDRO<span>.DEV</span>
            </a></span>
    
    <div className="btns-top">
        <button id="btn-share" className="btn-topo-icone" title="Compartilhar Link">
            <i className="fa-solid fa-share-nodes"></i>
        </button>
        
    <div className="container-idioma">
        <button className="btn-idioma" type="button" id="btnIdioma" onclick="toggleIdiomas()"><i className="fa-solid fa-language"></i>
        </button>
            <div className="idioma-menu" id="idiomaMenu">
                    <button onclick="selecionarIdioma('pt-br')" data-lang="pt-br" className="active">🇧🇷 Português (BR)</button>
                    <button onclick="selecionarIdioma('pt')" data-lang="pt">🇵🇹 Português (PT)</button>
                    <button onclick="selecionarIdioma('en')" data-lang="en">🇺🇲 English (EN)</button>
                    <button onclick="selecionarIdioma('es')" data-lang="es">🇪🇸 Español (ES) </button>
                    <button onclick="selecionarIdioma('zh')" data-lang="zh">🇨🇳 Chinês (ZH)</button>
                    <button onclick="selecionarIdioma('ja')" data-lang="ja">🇯🇵 Japonês (JA)</button>
                    <button onclick="selecionarIdioma('ko')" data-lang="ko">🇰🇷 Coreano (KO)</button>
                    <button onclick="selecionarIdioma('de')" data-lang="de">🇩🇪 Alemão (DE)</button>
                    <button onclick="selecionarIdioma('fr')" data-lang="fr">🇫🇷 Francês (FR)</button>
                    <button onclick="selecionarIdioma('it')" data-lang="it">🇮🇹 Italiano (IT)</button>
                    <button onclick="selecionarIdioma('ru')" data-lang="ru">🇷🇺 Russo (RU)</button>
             </div>
        </div>

        <div className="navbar-container">
                    <button id="botao-menu" className="btn-topo-icone" title="Menu" onclick="toggleNavMenu()">
                        <i className="fa-solid fa-bars"></i>
                    </button>
                    <div className="nav-menu" id="navMenu">
                        <h1 className="navbar-logonome">
                            <a href="#">&gt;_Alexsandro<span>.Dev</span></a>
                           <button className="btn-toclose" onclick="toggleNavMenu()" title="Fechar Menu"><i className="fa-solid fa-xmark"></i></button></h1>

                 
                    <a href="#" data-i18n="nav.home"><i className="fa-solid fa-house"></i> Página Principal</a>
                    
                    <a href="#Sobremim" data-i18n="nav.aboutme"><i className="fa-solid fa-user"></i> Sobre mim</a>
                    
                    <a href="#stacks-techs" data-i18n="nav.stacks"><i className="fa-solid fa-layer-group"></i> Stacks</a>
                    
                    <a href="#projects" data-i18n="nav.projects"><i className="fa-solid fa-share-nodes"></i> Projetos</a>
                    
                    <a href="#education" data-i18n="nav.education"><i className="fa-solid fa-graduation-cap"></i> Educação</a>
                    
                    <a href="#contact" data-i18n="nav.contact" ><i className="fa-solid fa-comments"></i> Contato</a>
                    
                    <a href="#" data-i18n="nav.guestbook"><i className="fa-solid fa-book-open"></i> Livro de Visitas</a>
                </div>
            </div>
        </div>
    </div>
</header>
  )
}
