import './App.css'
import banner01 from '/images/banner01.jpeg'
import banner02 from '/images/banner02.jpeg'
import banner03 from '/images/banner03.jpeg'
import logoNegro from '/images/logo-negro.png'

function App() {
  return (
    <div className="app">
      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay" />
        <img alt="" className="hero-bg" src={banner01} />
        <div className="hero-content">
          <img src={logoNegro} alt="RESRES" className="hero-logo" />
          <h1 className="hero-title">Construir valor inmobiliario empieza antes de vender.</h1>
          <p className="hero-subtitle">
            Antes de vender. Antes de construir.<br />
            Existe una etapa que define todo lo que viene después.
          </p>
        </div>
      </section>

      {/* PUENTE */}
      <section className="puente">
        <div className="content">
          <p className="puente-text">
            Las oportunidades abundan.<br />
            <span className="puente-text-accent">El criterio escasea.</span>
          </p>
        </div>
      </section>

      {/* QUÉ HACEMOS */}
      <section className="que-hacemos">
        <div className="content">
          <h2 className="section-title">Antes de salir al mercado, un proyecto necesita estructura.</h2>
          <p className="section-body">
            Ordenamos el proyecto antes de salir al mercado.<br />
            De la idea al producto listo para vender.
          </p>
        </div>
      </section>

      {/* CÓMO APORTAMOS VALOR */}
      <section className="valor">
        <div className="content">
          <h2 className="section-title">Todo lo que un proyecto necesita, en el orden correcto.</h2>
          <div className="pilares-grid">
            {[
              {
                label: 'Ubicación',
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
              },
              {
                label: 'Producto',
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
              },
              {
                label: 'Marca',
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
              },
              {
                label: 'Estructura comercial',
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
              },
              {
                label: 'Aliados',
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
              },
              {
                label: 'Salida al mercado',
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
              },
            ].map((p) => (
              <div className="pilar-card" key={p.label}>
                <span className="pilar-icon">{p.icon}</span>
                <span className="pilar-label">{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESPALDO */}
      <section className="respaldo">
        <div className="content">
          <h2 className="section-title">Una red de aliados para elevar cada proyecto.</h2>
          <div className="stat-large">+13MM USD</div>
          <p className="stat-label">en proyectos activos</p>
          <div className="proyectos-grid">
            {[
              { nombre: 'Framework', monto: '5.300.000', img: banner03 },
              { nombre: 'Unión Plaza (San Lorenzo)', monto: '5.400.000', img: banner02 },
              { nombre: 'Unión 512', monto: '2.500.000', img: banner01 },
            ].map((p) => (
              <div className="proyecto-card" key={p.nombre}>
                <div className="proyecto-img" style={{ backgroundImage: `url(${p.img})` }} />
                <div className="proyecto-info">
                  <h3 className="proyecto-nombre">{p.nombre}</h3>
                  <p className="proyecto-monto">{p.monto} USD <span className="proyecto-volumen">volumen de venta</span></p>
                </div>
              </div>
            ))}
          </div>
          <h3 className="aliados-title">Aliados estratégicos</h3>
          <div className="aliados-grid">
            {['Path Urban', 'LGD Arquitectos', 'Merco'].map((a) => (
              <div className="aliado-logo" key={a}>{a}</div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA 1 */}
      <section className="cta-section">
        <div className="content">
          <a href="#formulario" className="cta-button">Empezá la conversación</a>
        </div>
      </section>

      {/* FORMULARIO */}
      <section className="form-section" id="formulario">
        <div className="content">
          <p className="form-intro">
            Trabajamos con desarrolladores, inversores, arquitectos y agencias.<br />
            Contanos desde dónde llegás y en qué podemos ayudarte.
          </p>
          <form className="form" onSubmit={(e) => e.preventDefault()}>
            <label className="form-label">
              Nombre *
              <input type="text" className="form-input" required placeholder="Tu nombre" />
            </label>
            <label className="form-label">
              Email o WhatsApp *
              <input type="text" className="form-input" required placeholder="email@ejemplo.com / +549..." />
            </label>
            <label className="form-label">
              Etapa del proyecto
              <select className="form-input form-select">
                <option value="">Seleccioná una opción</option>
                <option>Tengo una idea</option>
                <option>Tengo el terreno</option>
                <option>En desarrollo</option>
                <option>Buscando inversión</option>
              </select>
            </label>
            <label className="form-label">
              ¿Algo puntual que quieras contarnos?
              <textarea className="form-input form-textarea" rows={3} placeholder="Opcional" />
            </label>
            <button type="submit" className="form-submit">Hablemos</button>
          </form>
          <p className="form-micro">Sin spam. Te contactamos en menos de 24hs.</p>
        </div>
      </section>

      {/* CTA 2 */}
      <section className="cta2-section">
        <div className="content">
          <p className="cta2-title">¿Preferís hablar directo?</p>
          <a href="#" className="cta2-button">Agendá una llamada</a>
          <a href="#" className="cta2-button cta2-button-outline">Escribinos por WhatsApp</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="content">
          <img src={logoNegro} alt="RESRES" className="footer-logo" />
          <p className="footer-text">© 2026 RESRES — Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
