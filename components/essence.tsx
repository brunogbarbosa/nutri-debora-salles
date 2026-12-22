import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Saúde da mulher", detail: "Um olhar integral para o corpo da mulher — não um sintoma isolado, mas o conjunto: ciclo, rotina, exames e individualidade.", Icon: LeafIcon },
  { title: "Fertilidade", detail: "Cuidado nutricional para quem está se preparando para a maternidade, com acolhimento em cada etapa dessa jornada.", Icon: MotionIcon },
  { title: "Endometriose e hormônios", detail: "Alimentação como aliada no cuidado com endometriose, SOP e perimenopausa, respeitando o seu momento.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Corpo, ciclo<br />e <em>vida real.</em></h2>
          <p className={styles.note} data-reveal>Saúde da mulher não é sobre um sintoma isolado. É sobre entender o corpo por inteiro — e cuidar dele através da alimentação.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como agendar <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
