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
              { label: 'Ubicación', icon: '📍' },
              { label: 'Producto', icon: '📦' },
              { label: 'Marca', icon: '🏷️' },
              { label: 'Estructura comercial', icon: '📊' },
              { label: 'Aliados', icon: '🤝' },
              { label: 'Salida al mercado', icon: '🚀' },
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
