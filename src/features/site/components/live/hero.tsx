import type { CSSProperties } from 'react'
import { MAIN_ACTION, heroWords, marqueeTools } from '../../content'

/* The home hero, as the brand manual asks («Web y perfiles»): a Blanco ground, the words on the left, one
   main button, and on the right a sample of the product with made-up data in place of a photograph: a
   financial dashboard (three figures, the monthly sales, the cash forecast). Flat colours: Azul KPI for the
   series, Referencia for last year, and Naranja Dato on the one bar the note talks about. Under it, the tools
   we connect, in a running strip. */

const SALES = [38, 52, 46, 61, 57, 70, 64, 78, 72, 86, 81, 94]
const LINE = 'M0 46 L12 40 L24 43 L36 32 L48 35 L60 24 L72 28 L84 17 L96 20 L108 10 L120 13'
const LAST_YEAR = 'M0 49 L12 46 L24 47 L36 41 L48 42 L60 35 L72 37 L84 30 L96 31 L108 25 L120 26'
const FORECAST = 'M120 13 L132 9 L144 11 L156 5'

const v = (vars: Record<string, string | number>) => vars as CSSProperties

function Figure({ title, value, change }: { title: string; value: string; change: string }) {
  return (
    <div className="lv-w lv-kpi">
      <p className="lv-w__t">{title}</p>
      <p className="lv-kpi__v lv-num">{value}</p>
      <p className="lv-up lv-num">{change}</p>
    </div>
  )
}

function ProductSample() {
  return (
    <figure
      className="lv-sample"
      role="img"
      aria-label="Muestra de un cuadro de mando financiero con datos ficticios: ventas del año, tesorería, margen bruto, ventas mensuales y previsión de caja."
    >
      <div className="lv-sample__bar">
        <b>Cuadro de mando financiero</b>
        <span className="lv-tag">Datos ficticios</span>
      </div>
      <div className="lv-sample__kpis">
        <Figure title="Ventas del año" value="4,82 M€" change="▲ +8,6 %" />
        <Figure title="Tesorería" value="1,36 M€" change="▲ +3,2 %" />
        <Figure title="Margen bruto" value="43,5 %" change="▲ +2,1 pt" />
      </div>
      <div className="lv-sample__charts">
        <div className="lv-w">
          <p className="lv-w__t">
            Ventas mensuales <small>miles de €</small>
          </p>
          <div className="lv-bars" aria-hidden="true">
            {SALES.map((h, i) => (
              <span
                key={i}
                className={i === SALES.length - 1 ? 'is-dato' : undefined}
                style={v({ '--h': `${h}%`, '--d': `${i * 0.05}s` })}
              />
            ))}
          </div>
        </div>
        <div className="lv-w">
          <p className="lv-w__t">
            Previsión de caja <small>a 90 días</small>
          </p>
          <svg className="lv-line" viewBox="0 0 160 52" preserveAspectRatio="none" aria-hidden="true">
            <path className="lv-line__prev" d={LAST_YEAR} />
            <path className="lv-line__path" d={LINE} pathLength={1} />
            <path className="lv-line__fc" d={FORECAST} />
          </svg>
          <ul className="lv-legend">
            <li>Este año</li>
            <li>Año anterior</li>
            <li>Previsión</li>
          </ul>
        </div>
      </div>
      <p className="lv-sample__note">
        <b>Diciembre cierra con 470 mil € de ventas</b>, el mes más alto del año. Ejercicio 2026 frente a 2025.
      </p>
    </figure>
  )
}

export function Hero() {
  return (
    <section className="hero lv-hero" data-enter="" aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text lv-hero__grid">
          <div className="lv-hero__copy">
            <p className="hero__kicker lv-kicker">
              <span className="dot" /> Consultora de datos e IA en Madrid
            </p>
            <h1 id="hero-h">
              El futuro de tu sector <span className="lv-h1-accent">lo lideras tú</span>
            </h1>
            <p className="lv-rotate-line">
              Convertimos tus datos en{' '}
              <span className="lv-rotate" aria-hidden="true">
                {heroWords.map((word, i) => (
                  <span key={word} style={v({ '--i': i })}>
                    {word}
                  </span>
                ))}
              </span>
              <span className="sr-only">{heroWords.join(', ')}</span>
            </p>
            <p className="hero__lead">
              Unimos tu ERP, tu CRM y tus hojas de cálculo en una única fuente de verdad, y la IA trabaja sobre ella.
              Una cadena de más de 50 tiendas pasó de 3 días a 3 horas en sus informes.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href="#demo">
                {MAIN_ACTION}
              </a>
              <a className="link" href="#ia">
                IA y automatización
              </a>
            </div>
          </div>

          <ProductSample />
        </div>

        <div className="hero-strip lv-marquee" aria-label="Herramientas que conectamos">
          <p className="t-label">Conectamos</p>
          <div className="lv-marquee__view">
            <ul className="lv-marquee__track">
              {[...marqueeTools, ...marqueeTools].map((tool, i) => (
                <li key={`${tool.id}-${i}`} aria-hidden={i >= marqueeTools.length ? true : undefined}>
                  <img src={`/assets/icons/${tool.id}.svg`} alt="" width={20} height={20} loading="lazy" />
                  {tool.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
