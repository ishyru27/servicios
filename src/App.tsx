import { useState } from 'react'
import { Arrow } from './Arrow'
import { Choice } from './Choice'
import { Cost } from './Cost'
import { Footer } from './Footer'
import { Industries } from './Industries'
import { Languages } from './Languages'
import { LinkedIn } from './LinkedIn'
import { Nav } from './Nav'
import { Services } from './Services'
import { Tag } from './Tag'
import { useContent } from './language'
import { chat, images, linkedin, matchpointUrl } from './site'

export function App() {
  const { hero, businesses, needs, matchpoint, vision, fit, work, services, ui, message } = useContent()
  // Se guarda la posición, así lo elegido se mantiene al cambiar de idioma
  const [business, setBusiness] = useState(0)
  const [need, setNeed] = useState(0)
  const link = chat(message(businesses[business], needs[need].label))
  const whatsapp = { target: '_blank', rel: 'noreferrer' }

  return (
    <>
      <Nav />
      <Languages />
      <main>
        <section className="hero" id="inicio">
          <div className="offer">
            <p className="lead">{hero.name}</p>
            <h1>{hero.title}</h1>
          </div>
          <div className="pitch">
            <p className="years"><strong>{hero.years}</strong> {hero.yearsLabel}</p>
            <p>{hero.text}</p>
            <div className="actions">
              <a className="button" href={link} {...whatsapp}>{ui.write}</a>
              <a className="round" href={linkedin} aria-label="LinkedIn" {...whatsapp}><LinkedIn /></a>
            </div>
          </div>
          <div className="cards">
            <a className="card first" href="#servicios">
              <span className="soft">{services[0].name}</span>
              <strong>{hero.card}</strong>
              <Arrow />
            </a>
            <a className="card photo" href="#como-trabajo" aria-label={work.title}>
              <img src={images.meeting} alt={ui.meetingAlt} width="1000" height="1333" />
              <Arrow />
            </a>
            <figure className="card quote">
              <img src={images.face} alt="" width="126" height="126" />
              <blockquote>{hero.quote}</blockquote>
              <figcaption>{hero.name}</figcaption>
            </figure>
          </div>
        </section>

        <section className="band picker" id="empezar">
          <div className="sentence">
            <Choice label={ui.have} options={businesses} value={business} onChange={setBusiness} />{' '}
            <Choice label={ui.want} options={needs.map((n) => n.label)} value={need} onChange={setNeed} />
          </div>
          <div className="answer">
            <p aria-live="polite"><strong>{ui.startWith}</strong> {needs[need].start}</p>
            <a className="button" href={link} {...whatsapp}>{ui.write}</a>
          </div>
        </section>

        <section className="band services light over" id="servicios">
          <Tag n={1}>{ui.tags[0]}</Tag>
          <h2>{ui.servicesTitle}</h2>
          <Services />
        </section>

        <div id="ejemplos">
          <section className="band featured over">
            <Tag n={2}>{ui.tags[1]}</Tag>
            <div className="split">
              <h2>Matchpoint</h2>
              <div>
                <p className="lead">{matchpoint.lead}</p>
                <p>{matchpoint.text}</p>
                <a className="button" href={matchpointUrl}>{ui.visit}</a>
              </div>
            </div>
            <div className="panels">
              {matchpoint.panels.map((s, i) => (
                <figure key={images.panels[i]} className="rise">
                  <img src={images.panels[i]} alt={`${ui.panelAlt}: ${s.name.toLowerCase()}`} width="1500" height="938" loading="lazy" />
                  <figcaption><strong>{s.name}</strong> {s.text}</figcaption>
                </figure>
              ))}
            </div>
            <div className="product split">
              <h3>{ui.playerTitle}</h3>
            </div>
            <div className="screens">
              {matchpoint.phones.map((s, i) => (
                <figure key={images.phones[i]}>
                  <img src={images.phones[i]} alt={`${ui.phoneAlt}: ${s.name.toLowerCase()}`} width="640" height="1391" loading="lazy" />
                  <figcaption><strong>{s.name}</strong> {s.text}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <Industries />

          <section className="vision" id="tennis-vision">
            <div className="pin band">
              <div>
                <Tag n={4}>{ui.tags[3]}</Tag>
                <h2>Tennis Vision</h2>
                <p className="lead">{vision.lead}</p>
                <p>{vision.text}</p>
                <p className="soft note">{vision.note}</p>
                <a className="button" href={chat(vision.message)} {...whatsapp}>{ui.tryIt}</a>
              </div>
              <div className="phone">
                {vision.shots.map((s, i) => (
                  <figure key={images.vision[i]}>
                    <img src={images.vision[i]} alt={`Tennis Vision: ${s.text.toLowerCase()}`} width="540" height="1200" loading="lazy" />
                    <figcaption>{s.text}</figcaption>
                  </figure>
                ))}
                <span className="scan" />
              </div>
            </div>
          </section>
        </div>

        <section className="band fit light over">
          <Tag n={5}>{ui.tags[4]}</Tag>
          <div className="split">
            <h2>{fit.title}</h2>
            <p className="lead">{fit.lead}</p>
          </div>
          <div className="sides">
            {fit.sides.map((side) => (
              <div key={side.name} className="rise">
                <h3>{side.name}</h3>
                <ul>{side.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <Cost />

        <section className="band work over" id="como-trabajo">
          <img src={images.portrait} alt={ui.portraitAlt} width="980" height="1130" loading="lazy" />
          <div>
            <Tag n={7}>{ui.tags[6]}</Tag>
            <h2>{work.title}</h2>
            <p className="lead">{work.lead}</p>
            <ol>
              {work.steps.map((s) => (
                <li key={s.name} className="rise">
                  <h3>{s.name}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="strip light over" aria-hidden="true">
          <p>{services.map((x) => <span key={x.name}>{x.name}</span>)}</p>
        </div>
      </main>

      <Footer whatsapp={link} />

      <a className="float" href={link} {...whatsapp} aria-label={ui.write}>
        <img src={images.face} alt="" width="126" height="126" />
        <span>{ui.writeShort}</span>
      </a>
    </>
  )
}
