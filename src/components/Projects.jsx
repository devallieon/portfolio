import '../styles/projects.css';
export default function Peojects(){
  return(
    <section id="projects" aria-labelledby="title-project" class="section-project">

    <div class="container-project">
    <div class="header-project">
    <span class="code-comment">/* Onde o Full-Stack, no Front-End e Back-End se encontram */</span>
    <h2 id="title-project"><span class="grifado-title">03.</span> PROJETOS</h2>
    <p class="subtext-project">Aqui você encontra todos os projetos em que já trabalhei com foco em tentativa de compreender e resolver um problema real, sejam trabalhos pessoais ou com vínculos acadêmicos.
    </p>
    </div>

        <div class="projects-grid">
        <article class="project-card" itemscope itemtype="https://schema.org/WebSite">
            <img src="preview-portifolio.webp" alt="previa" />
            
        </article>
      
      
      
        </div>
    </div>
</section>
  )
}
