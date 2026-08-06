import styles from "./page.module.css";

const posts = [
  {
    title: "Joguei um camp",
    category: "Lifestyle",
    date: "20.08.2024",
    excerpt:
      "fui chamado para um time de jogo online fps e classificamos... Perdemos, mas foi muito legal conhecer novas pessoas",
  },
  {
    title: "Primeira apresentação no contrabaixo",
    category: "Lifestyle",
    date: "13.08.2024",
    excerpt:
      "Dias e noites ensaiando ficando nervoso cada dia que passava depois disso... foi a melhor coisa que ja fiz",
  },
  {
    title: "Viagem para o nordeste",
    category: "Saúde e bem estar",
    date: "05.08.2024",
    excerpt:
      "Viajamos para o nordeste conhecer mais sua cultura e achamos muito bom",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <span>Galocha Blog</span>
          <p>Seu guia para uma vida melhor e mais inspirada.</p>
        </div>
        <nav className={styles.nav}>
          <a href="#posts">Posts</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.heroLabel}>Novidades, lifestyle e experiências reais</p>
          <h1>Uma inspiração para você</h1>
          <p className={styles.heroText}>
            Navegue por conteúdo autêntico criado para quem busca um blog leve, visual e recheado de ideias práticas.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.buttonPrimary} href="#posts">
              Ver posts recentes
            </a>
            <a className={styles.buttonSecondary} href="#sobre">
              Quem somos
            </a>
          </div>
        </div>
      </section>

      <section id="posts" className={styles.postsSection}>
        <div className={styles.sectionHeader}>
          <span>Últimos posts</span>
          <h2>Conteúdo atualizado com estilo e clareza</h2>
        </div>
        <div className={styles.cardsGrid}>
          {posts.map((post) => (
            <article key={post.title} className={styles.card}>
              <div className={styles.cardMeta}>
                <span className={styles.category}>{post.category}</span>
                <span className={styles.date}>{post.date}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <a className={styles.readMore} href="#">
                Ler mais
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="sobre" className={styles.aboutSection}>
        <h2>Um blog pensado para leitores que gostam de conteúdo real</h2>
        <p>
          Aqui conto sobre como foi os lugares detalhe por detalhe 
        </p>
      </section>

      <footer id="contato" className={styles.footer}>
        <div>
          <span>Fique por dentro</span>
          <p>Assine a newsletter e receba os melhores posts direto no seu inbox.</p>
        </div>
        <div className={styles.footerLinks}>
          <a href="#">Instagram</a>
          <a href="#">Pinterest</a>
          <a href="#">Contato</a>
        </div>
      </footer>
    </div>
  );
}
