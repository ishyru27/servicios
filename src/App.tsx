import { useState } from 'react'
import { Choice } from './Choice'
import { Nav } from './Nav'
import { businesses, chat, hero, matchpoint, me, needs, services, vision } from './content'

export function App() {
  const [business, setBusiness] = useState(businesses[0])
  const [need, setNeed] = useState(needs[0])
  const message = `Hola Luis, tengo ${business} y necesito ${need.label}. ¿Lo charlamos?`
  const whatsapp = { target: '_blank', rel: 'noreferrer' }

  return (
    <>
      <Nav />
      <main>
        <section className="hero" id="inicio">
          <div className="offer">
            <p className="lead">{hero.name}</p>
            <h1>{hero.title}</h1>
          </div>
          <img className="portrait" src={hero.photo} alt="Luis Carvajal Salazar en un estadio de tenis" width="980" height="1130" />
          <div className="pitch">
            <p>{hero.text}</p>
            <div className="actions">
              <a className="button" href="#empezar">Contame qué necesitás</a>
              <a className="button plain" href="#servicios">Ver servicios</a>
            </div>
          </div>
        </section>

        <section className="band picker" id="empezar">
          <div className="sentence">
            <Choice label="Tengo" options={businesses} value={business} onChange={setBusiness} />{' '}
            <Choice label="y necesito" options={needs.map((n) => n.label)} value={need.label} onChange={(v) => setNeed(needs.find((n) => n.label === v) ?? needs[0])} />
          </div>
          <div className="answer">
            <p aria-live="polite"><strong>Empezaría por esto:</strong> {need.start}</p>
            <a className="button" href={chat(message)} {...whatsapp}>Escribime por WhatsApp</a>
          </div>
        </section>

        <section className="band services" id="servicios">
          <h2>Qué puedo hacer por vos</h2>
          <ul>
            {services.map((s) => (
              <li key={s.name} className="rise">
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <div id="ejemplos">
          <section className="band featured">
            <div className="split">
              <h2>Matchpoint</h2>
              <div>
                <p className="lead">{matchpoint.lead}</p>
                <p>{matchpoint.text}</p>
                <a className="button" href={matchpoint.url}>Visitar usematchpoint.com</a>
              </div>
            </div>
            <div className="panels">
              {matchpoint.panels.map((s) => (
                <figure key={s.src} className="rise">
                  <img src={s.src} alt={`Panel web de Matchpoint: ${s.name.toLowerCase()}`} width="1500" height="938" loading="lazy" />
                  <figcaption><strong>{s.name}</strong> {s.text}</figcaption>
                </figure>
              ))}
            </div>
            <div className="product split">
              <h3>Y el jugador, desde su teléfono</h3>
            </div>
            <div className="screens">
              {matchpoint.phones.map((s) => (
                <figure key={s.src}>
                  <img src={s.src} alt={`App móvil de Matchpoint: ${s.name.toLowerCase()}`} width="640" height="1391" loading="lazy" />
                  <figcaption><strong>{s.name}</strong> {s.text}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="vision">
            <div className="pin band">
              <div>
                <h2>Tennis Vision</h2>
                <p className="lead">{vision.lead}</p>
                <p>{vision.text}</p>
                <p className="soft note">{vision.note}</p>
                <a className="button" href={chat(vision.message)} {...whatsapp}>Quiero probarlo</a>
              </div>
              <div className="phone">
                {vision.shots.map((s) => (
                  <figure key={s.src}>
                    <img src={s.src} alt={`Tennis Vision: ${s.text.toLowerCase()}`} width="540" height="1200" loading="lazy" />
                    <figcaption>{s.text}</figcaption>
                  </figure>
                ))}
                <span className="scan" />
              </div>
            </div>
          </section>
        </div>

        <section className="about" id="quien-soy">
          <div className="band split">
            <h2>{me.title}</h2>
            <div>
              <p className="lead">{me.lead}</p>
              <p>{me.text}</p>
            </div>
          </div>
          <img src={me.photo} alt="Luis por pegarle a la pelota en una cancha de polvo de ladrillo, de noche" width="1290" height="556" loading="lazy" />
        </section>
      </main>

      <footer className="band contact" id="contacto">
        <h2>Hablemos</h2>
        <div className="big-links">
          <a href={chat(message)} {...whatsapp}><span>WhatsApp</span></a>
        </div>
        <p className="soft">Luis Carvajal Salazar, Buenos Aires</p>
      </footer>
    </>
  )
}
