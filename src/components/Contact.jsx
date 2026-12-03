import '../styles/contact.css'
export default function Contact(){
  return (
    <section id="contact" className="contact-section">
        <div className="contact-container">
        <h3 className="contact-titletop">CONTATO</h3>
        <div className="contact-header">
        /*--- Informações & Redes/Contatos---*/
        <div className="contact-info">
        
        <span className="code-comment">/* fale comigo */</span>
        <h2>VAMOS TRABALHAR JUNTOS <b className="char-question">?</b></h2>
        <p>Possui alguma ideia de projeto (site, portifólio, landing page, bot, api) em mente ou gostaria de conversar sobre tecnologia, programação, softwares e nuvem? Me envie uma mensagem! Respondo o mais breve possivel ;D.</p>
        <div className="info-item">
            <span><i className="fa-solid fa-location-dot"></i> Localização: </span>
            <a href="https://maps.app.goo.gl/NdNGynAQi8EGUgX46?g_st=ac" target="_blank" rel="noopener noreferrer">Osasco, SP — Brasil</a>
            <button type="button" className="btn-copy" data-copy="https://maps.app.goo.gl/NdNGynAQi8EGUgX46?g_st=ac" target="_blanck" rel="noopener noreferrer" title="copiar link" aria-label="copiar da localização"><svg className="icon-copy" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg><svg className="icon-check hidden" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </button>
            </div>
        </div>
        <div className="info-item">
            <span><i className="fa-solid fa-envelope"></i> Email:</span>
            <a className="" href="mailto: alexsandrobnfoffice@gmail.com" target="_blank" rel="noopener noreferrer">alexsandrobnfoffice@gmail.com</a>
            
            <button type="button" className="btn-copy" data-copy="alexsandrobnfoffice@gmail.com" target="_blanck" rel="noopener noreferrer" title="copiar link" aria-label="copiar destinatário do email"><svg className="icon-copy" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg><svg className="icon-check hidden" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </button>
        </div>
        <div className="info-item">
            <span><i className="fa-solid fa-file-lines" aria-hidden="true"></i> Currículo: </span>
            <a href="/curriculo.pdf" target="_blank" rel="noopener noreferrer">Baixar currículo em PDF</a>
            
            <button type="button" className="btn-copy" data-copy="/currículo.pdf" target="_blanck" rel="noopener noreferrer" title="copiar link" aria-label="copiar destinatário do email"><svg className="icon-copy" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg><svg className="icon-check hidden" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </button>
        </div>
        <div className="info-item">
            <span><i className="fa-brands fa-whatsapp"></i> WhatsApp: </span>
            <a href="https://wa.me/5511945872182" target="_blank" rel="noopener noreferrer">+55 (11) 94587-2182</a>
            
            <button type="button" className="btn-copy" data-copy="+5511945872182" aria-label="Copiar número do WhatsApp" title="Copiar número">
            <svg className="icon-copy" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <svg className="icon-check hidden" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
    </button>
    </div>
        <div className="info-item">
            <span><i className="fa-brands fa-github"></i> GitHub:</span>
            <a href="https://github.com/devallieon" target="_blank" rel="noopener noreferrer" >https://github.com/devallieon</a>
            
            <button type="button" className="btn-copy" data-copy="https://github.com/devallieon" target="_blanck" rel="noopener noreferrer" title="copiar link" aria-label="Copiar Link do GitHub"><svg className="icon-copy" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg><svg className="icon-check hidden" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </button>
        </div>
        
        <div className="info-item">
            <span><i className="fa-brands fa-linkedin"></i> LinkedIn:</span><a href="https://www.linkedin.com/in/alexsandro-barbosa-72573535b" target="_blank" rel="noopener noreferrer" >linkedin.com/in/alexsandro-bnf</a>
            <button type="button" className="btn-copy" data-copy="https://www.linkedin.com/in/alexsandro-barbosa-72573535b" target="_blanck" rel="noopener noreferrer" title="copiar link" aria-label="Copiar Link do LinkedIn"><svg className="icon-copy" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg><svg className="icon-check hidden" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </button>
        </div>
        /*--- FORMULÁRIO -*/
        <form id="contact-form" className="contact-formc">
        <div className="form-group">
        <label for="nome">Nome Completo</label>
        <input type="text" id="nome" name="nome" placeholder="Seu nome e sobrenome" maxlength="50" minlength="3" required />
        </div>
        <div className="form-group">
        <label for="email">E-mail</label>
        <input type="email" id="email" name="email" placeholder="seu@email.com" maxlength="55" minlength="3" required />
        </div>
         <div className="form-group">
        <label for="text">Assunto</label>
        <input type="text" id="assunto" name="assunto" placeholder="Sobre o que vamos conversar" maxlength="46" minlength="6" required />
        </div>
        <div className="form-group">
        <label for="message">Mensagem</label> 
        <div className="textarea-wrapper">
        <textarea id="message" name="message" rows="5" placeholder="Sua mensagem..." maxlength="500" minlength="20" required></textarea>
        <small className="char-count"><span id="counter">500</span></small>
        </div>
        </div>
        <button type="submit" className="btn-submit" >ENVIAR</button>
        
        <div id="alert-status" className="alert-msg"></div>
        </form>
        
            <div id="success-screen" className="success-card">
                <h3 data-i18n="msgform-title">&#127881 PARABÉNS &#127881</h3>
                <p data-i18n="msgform-text">Sua mensagem foi enviada com 100% de sucesso :D! Por favor aguarde, estarei entrando em contato o mais breve possível! &#x2728</p>
                <button type="button" id="btn-reset-view" className="btn-restart" data-i18n="btn-form-restart">RECOMEÇAR</button>
            </div>    
        </div>
        </div>
  </section>
    )
}
