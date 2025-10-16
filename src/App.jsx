import React from 'react';
import './App.css'; 

const demos = [
  {
    title: "Logomaker Portfolio",
    image: "https://play-lh.googleusercontent.com/fIX0cY3pcaxqmNGnFWvaUVzvvXiBpqJSrQ_5wIdUElNtoVxSkcFetUG1kBCvqIsSlhxX",
    liveLink: "https://simplelogomaker.vercel.app/",
    desc: "Minimalist və peşəkar logo portfolioları üçün dizayn.",
  },
  {
    title: "UX Designer Portfolio",
    image: "https://img.freepik.com/free-vector/gradient-ui-ux-background_23-2149052117.jpg",
    liveLink: "https://uxuidesigner.vercel.app/",
    desc: "Təmiz interfeys, UX dizaynçılar üçün mükəmməl bir vitrin.",
  },
  {
    title: "Videographer Portfolio",
    image: "https://emmaobrien.com/wp-content/uploads/2021/03/Personal-Branding-Photography-Fynn-Studio-Johannesburg-045-1477x1800.jpg",
    liveLink: "https://simpleportfolio-swart.vercel.app/",
    desc: "Dinamik video qalereya ilə dolğun portfel dizaynı.",
  },
  {
    title: "Jewellery Portfolio",
    image: "https://www.shutterstock.com/image-vector/jewelry-text-effect-typography-template-600w-2545176483.jpg",
    liveLink: "https://jewellery-gamma-three.vercel.app/",
    desc: "Zərif və premium zərgərlik vitrini üçün dizayn.",
  },
   {
    title: "Tattoo Artist Portfolio",
    image: "https://www.tattoolife.com/wp-content/uploads/2024/05/Tattoo-Artist-Jae-Park-@park_tattooer-12.jpg",
    liveLink: "https://tattooartist-six.vercel.app/",
    desc: "Tatto Artist portfolio website",
  },
   {
    title: "Ressam Artist Portfolio",
    image: "https://i5.walmartimages.com/seo/Sensual-Woman-Female-Profile-Portrait-Soft-Pastel-Colour-Modern-Watercolour-Painting-Artwork-Framed-Wall-Art-Print-A4_09406027-5114-4696-ad43-88a8cb8acc78.031093519b171a68a2a97433df5d6e10.jpeg",
    liveLink: "https://ressamartist.vercel.app/",
    desc: "Ressam Artist portfolio website",
  }

  
];

const App = () => {
  return (
    <div className="container">
      <header className="hero">
        <h1>Portfolio Demo Vitrini</h1>
        <p>Fərdi sahələr üçün xüsusi hazırlanmış peşəkar portfel saytları.</p>
      </header>

      <section className="demo-grid">
        {demos.map((demo, index) => (
          <div key={index} className="demo-card">
            <img src={demo.image} alt={demo.title} />
            <h2>{demo.title}</h2>
            <p>{demo.desc}</p>
            <div className="btn-group">
              <a href={demo.liveLink} target="_blank" rel="noopener noreferrer" className="btn">
                Canlı Bax
              </a>
              <a href="https://wa.me/994513562838" target="_blank" className="btn secondary">
                Sifariş Et
              </a>
            </div>
          </div>
        ))}
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Nicat Kazımlı | Bütün hüquqlar qorunur.</p>
      </footer>
    </div>
  );
};

export default App;
