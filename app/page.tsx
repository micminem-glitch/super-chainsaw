import React from 'react';

export default function Home() {
  return (
    <>
      <header>
        <div className="logo">Nena Glams</div>
        <nav>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <a href="#contact" className="nav-cta">Book now</a>
      </header>

      <section className="hero">
        <div className="hero-bg"></div>
        <p className="eyebrow">Bridal &amp; editorial makeup artist</p>
        <h1 className="hero-title display">
          Nena<br />
          <span className="italic">Glams<span className="swipe"></span></span>
        </h1>
        <p className="hero-sub">Skin-first makeup for weddings, shoots, and nights you want to remember exactly as they felt.</p>

        <div className="hero-row">
          <a href="#contact" className="btn-primary">Reserve your date →</a>
          <div className="hero-meta">
            <div><strong>9 yrs</strong>behind the brush</div>
            <div><strong>300+</strong>faces glammed</div>
            <div><strong>Lagos</strong>&amp; travel-ready</div>
          </div>
        </div>
      </section>

      <div className="swatch-strip">
        <span style={{ background: '#e7b6a6' }}></span>
        <span style={{ background: '#c69a54' }}></span>
        <span style={{ background: '#7a2e3b' }}></span>
        <span style={{ background: '#d8c4a8' }}></span>
        <span style={{ background: '#f3e9de' }}></span>
        <span style={{ background: '#4a1f22' }}></span>
      </div>

      <section id="about" className="about">
       <div 
  className="about-portrait" 
  style={{ 
    backgroundImage: "url('/portrait.jpg')", 
    backgroundSize: "cover", 
    backgroundPosition: "center" 
  }}
></div>
        <div className="about-body">
          <p>I don't do "one look fits all." I mix the shade, the finish, and the mood to match the face in front of me — and the day it's for.</p>
          <p>Nena Glams started in a bedroom mirror and grew into a full bridal and editorial practice trusted by brides, brands, and photographers who need makeup that holds up under any light — flash, golden hour, or church hall fluorescents.</p>
          <p>Every booking starts with a real conversation: your skin, your outfit, your event timeline, and how long you need this face to last.</p>
          <div className="credentials">
            <div>Trained in HD &amp; airbrush application for photo and video</div>
            <div>Skin-first approach — no cakey bases, ever</div>
            <div>On-location kit for weddings anywhere in the state</div>
          </div>
        </div>
      </section>

      <section id="services">
        <div className="section-head">
          <h2 className="display">Services</h2>
          <p>Every price includes a consultation call and a full face + touch-up kit on the day.</p>
        </div>
        <div className="services-list">
          <div className="service-row">
            <h3 className="display">Bridal Glam</h3>
            <div className="desc">Trial session + wedding-day application for the bride. Touch-up kit left with your bridal party.</div>
            <div className="price">from $250</div>
          </div>
          <div className="service-row">
            <h3 className="display">Bridal Party</h3>
            <div className="desc">Add-on faces for bridesmaids and family, done alongside the bride on the morning of.</div>
            <div className="price">from $95 / face</div>
          </div>
          <div className="service-row">
            <h3 className="display">Editorial &amp; Shoots</h3>
            <div className="desc">Look development with your photographer or stylist ahead of time, plus on-set touch-ups.</div>
            <div className="price">from $180</div>
          </div>
          <div className="service-row">
            <h3 className="display">Special Occasion</h3>
            <div className="desc">Birthdays, graduations, date nights — a full glam face built around your outfit.</div>
            <div className="price">from $120</div>
          </div>
          <div className="service-row">
            <h3 className="display">1:1 Lesson</h3>
            <div className="desc">Two hours, your own kit and face — learn the techniques I actually use on clients.</div>
            <div className="price">from $150</div>
          </div>
        </div>
      </section>

      <section id="portfolio">
        <div className="section-head">
          <h2 className="display">Recent looks</h2>
          <p>A small selection of the moods I get booked for most.</p>
        </div>
        <div className="moodboard">
         <div className="look look1" style={{ backgroundImage: "url('/look1.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
  <span>Bridal Glow</span>
</div>

<div className="look look2" style={{ backgroundImage: "url('/look2.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
  <span>Soft Smoke Editorial</span>
</div>

<div className="look look3" style={{ backgroundImage: "url('/look3.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
  <span>Bronze Goddess</span>
</div>

<div className="look look4" style={{ backgroundImage: "url('/look4.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
  <span>Clean Girl Everyday</span>
</div>        </div>
      </section>

      <section>
        <div className="section-head">
          <h2 className="display">What clients say</h2>
          <p></p>
        </div>
        <div className="quotes">
          <div className="quote">
            <p>"She listened to what I actually wanted instead of pushing her own look. My skin looked like skin, just better."</p>
            <div className="who">— Amara, Bride</div>
          </div>
          <div className="quote">
            <p>"Ten hour shoot day and my face didn't move once. She checked in between every setup without me asking."</p>
            <div className="who">— Tobi, Photographer</div>
          </div>
          <div className="quote">
            <p>"Booked her for my birthday on a whim and now she's the only person allowed near my face."</p>
            <div className="who">— Chiamaka, Client</div>
          </div>
        </div>
      </section>

      <div className="cta" id="contact">
        <h2 className="display">Let's talk about your date.</h2>
        <a href="mailto:hello@nenaglams.com" className="btn-primary">hello@nenaglams.com →</a>
      </div>

      <footer>
        <div>© 2026 Nena Glams. All faces final.</div>
        <div className="fnav">
          <a href="#">Instagram</a>
          <a href="#">TikTok</a>
          <a href="#about">About</a>
        </div>
      </footer>
    </>
  );
}