import "./style.css";

type Project = {
  title: string;
  description: string;
  tech: string[];
  link: string;
};

const projects: Project[] = [
  {
    title: "AppGuardian",
    description: "アプリ使用時間を管理するAndroidアプリ",
    tech: ["Kotlin", "Jetpack Compose"],
    link: "#",
  },
  {
    title: "天気アプリ",
    description: "APIを使った天気表示Webアプリ",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "#",
  },
  {
    title: "Web制作",
    description: "UI設計を意識したWebページ制作",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "#",
  },
  {
    title: "Portfolio",
    description: "TypeScriptで制作したポートフォリオサイト",
    tech: ["TypeScript", "Vite"],
    link: "#",
  },
  {
    title: "学習アプリ",
    description: "学習内容を管理するWebアプリ",
    tech: ["JavaScript", "Node.js"],
    link: "#",
  },
  {
    title: "UI Design",
    description: "Figmaを用いたUIデザイン制作",
    tech: ["Figma"],
    link: "#",
  },
];

const app = document.querySelector<HTMLDivElement>("#app");

if (app) {
  app.innerHTML = `
    <header class="header">
      <div class="header-logo">藤田　遼大</div>
      <nav class="nav">
        <a href="#home">ホーム</a>
        <a href="#profile" class="active">プロフィール</a>
      </nav>
    </header>

    <main>
      <section class="profile-section" id="profile">
        <h1>プロフィール</h1>

        <div class="profile-card">
          <div class="profile-top">
            <div class="profile-icon"></div>

            <div class="basic-info">
              <h2>基本情報</h2>
              <p><span>氏名</span>藤田　遼大</p>
              <p><span>学校</span>東京デザインテクノロジーセンター専門学校</p>
              <p><span>専攻</span>UI/UXデザイナー専攻</p>
              <p><span>メール</span>ietsryota0914@gmail.com</p>
              <p><span>趣味</span>エレキギター、アニメ鑑賞、飼っているウサギと触れ合うこと</p>
            </div>
          </div>

          <div class="profile-content">
            <h2>自己紹介</h2>
            <p>
              専門学校での開発プロジェクトやハッカソンを通じて、
              仕様を整理しながら実現可能な形に落とし込む力を身につけました。
              チーム開発では、意見をすり合わせながら認識のズレを減らし、
              限られた時間の中でも効率よく開発を進めることを意識しています。
            </p>
            <p>
              また、UI/UXデザイナー専攻として、見た目だけでなく
              使いやすさを考えた設計を意識しながら制作に取り組んでいます。
            </p>
          </div>

          <div class="skill-content">
            <h2>スキル</h2>
            <div class="skill-list">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>TypeScript</span>
              <span>Kotlin</span>
              <span>Git</span>
              <span>Figma</span>
              <span>Node.js</span>
              <span>Vue.js</span>
            </div>
          </div>
        </div>
      </section>

      <section class="works-section">
        <h2>制作物</h2>
        <div class="works-grid">
          ${projects
            .map(
              (project) => `
              <a class="work-card" href="${project.link}">
                <div class="work-image">
                  <span>🔗</span>
                </div>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="tech-list">
                  ${project.tech.map((tech) => `<span>${tech}</span>`).join("")}
                </div>
              </a>
            `
            )
            .join("")}
        </div>
      </section>
    </main>
  `;
}