import '../styles/education.css';

export default function Education() {
  return(
    
  <section id="education" className="section-education" aria-labelledby="title-education">
  <div className="container-education">
    <div className="header-education">
      <span className="code-comment" data-i18n="educ-codecomment">/* minha jornada & trajetória até aqui. */</span>
      <h2 id="title-education" data-i18n="title-educ"><span>04.</span> EDUCAÇÃO.</h2>
      <p className="subtext-education" data-i18n="subtext-educ">Acompanhe nesta seção o meu início e jornada da minha base técnica, formação e graduação na área de tecnologia.</p>
    </div>
    
    /* Botões de Abas */
    <div className="tabs-education">
      <button className="tab-btn active" data-tab="formacao">
        <i className="fa-solid fa-graduation-cap"></i> FORMAÇÃO
      </button>
      <button classname="tab-btn" data-tab="certificados">
        <i className="fa-solid fa-certificate"></i> CURSOS & CERTIFICADOS
      </button>
    </div>
    
  /* Aba 1: Formação */
    <div className="education-content active" id="tab-formacao">
      <div className="timeline">
        
      /* Formação 1: Graduação (Verde Neon) */
        <article className="timeline-item item-graduacao" itemscope itemtype="https://schema.org/EducationalOccupationalCredential">
          <div className="timeline-marker">
            <span className="timeline-dot ativo"></span>
          </div>
          
          <div className="timeline-body">
            <div className="timeline-header">
              <span className="timeline-period"><i className="fa-regular fa-calendar"></i> 08/2024 - 06/2026 (4 Semestres)</span>
              <span className="status-badge concluido">• CONCLUÍDO</span>
            </div>

            <h3 className="timeline-title" itemprop="recognizedBy">UNIVERSIDADE CRUZEIRO DO SUL VIRTUAL</h3>
            <h4 className="timeline-subtitle" itemprop="name">Graduado em Desenvolvimento Full-Stack.</h4>
            
            <p className="timeline-subtext">Formação focada no ciclo completo de desenvolvimento de software, abrangendo a arquitetura de interfaces modernas no Front-End, criação de APIs robustas no Back-End, modelagem de bancos de dados e integração com serviços em nuvem.</p>
            
            <div className="tags-techs">
              <span>Full Stack</span>
              <span>Estrutura de Dados</span>
              <span>APIs REST</span>
              <span>DevOps & Nuvem</span>
            </div>
          </div>
        </article>

        /*Formação 2: Técnico + TCC (Ciano / Azul)*/
        <article className="timeline-item item-tecnico" itemscope itemtype="https://schema.org/EducationalOccupationalCredential">
          <div className="timeline-marker">
            <span className="timeline-dot ativo"></span>
          </div>
          
          <div className="timeline-body">
            <div className="timeline-header">
              <span className="timeline-period"><i className="fa-regular fa-calendar"></i> 02/2021 - 12/2023 (6 Semestres)</span>
              <span className="status-badge concluido">• CONCLUÍDO</span>
            </div>

            <h3 className="timeline-title" itemprop="recognizedBy">PEI ESCOLA ESTADUAL CLAUDINEI GARCIA</h3>
            <h4 className="timeline-subtitle" itemprop="name">Curso Técnico Profissionalizante em Desenvolvimento de Sistemas.</h4>
            
            <p className="timeline-subtext">Curso técnico profissionalizante integrado ao ensino médio com formação voltada para fundamentos de lógica, programação estruturada, modelagem relacional e construção de aplicações comerciais.</p>
            
            <div className="tags-techs">
              <span>Lógica & Algoritmos</span>
              <span>Banco de Dados</span>
              <span>Engenharia de Software</span>
            </div>

            /*Botão de Download do TCC*/
            <div className="tcc-wrapper">
              <a href="assets/docs/TCC-Desenvolvimento-de-Sistemas.pdf" download class="btn-download-tcc" title="Baixar Trabalho de Conclusão de Curso">
                <i className="fa-solid fa-file-pdf"></i>
                <span>Baixar TCC do Curso (PDF)</span>
                <i className="fa-solid fa-download"></i>
              </a>
            </div>
          </div>
        </article>

      </div>
    </div>

    /*Aba 2: Cursos & Certificados*/
    <div className="education-content" id="tab-certificados">
      <div className="timeline">
        <article className="timeline-item item-tecnico" itemscope itemtype="https://schema.org/EducationalOccupationalCredential">
          <div className="timeline-marker">
            <span className="timeline-dot"></span>
          </div>
          <div className="timeline-body">
            <div className="timeline-header">
              <span className="timeline-period"><i className="fa-regular fa-calendar"></i> 2024</span>
              <span className="status-badge concluido">• CONCLUÍDO</span>
            </div>
            <h3 className="timeline-title" itemprop="recognizedBy">CISCO NETWORKING ACADEMY</h3>
            <h4 className="timeline-subtitle" itemprop="name">CCNA: Routing & Switching</h4>
            <p className="timeline-subtext">Fundamentos de infraestrutura de redes, protocolos TCP/IP, switching e segurança de comunicação.</p>
          </div>
        </article>
      </div>
    </div>  
  </div>
</section>
  )
}
