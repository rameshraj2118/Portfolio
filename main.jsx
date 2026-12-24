import React from 'react'
import {createRoot} from 'react-dom/client'
const resume = import.meta.env.BASE_URL + 'Ramesh_Rajpurohit_Resume.pdf'
import rag from './rag.svg'

import computer from './computer.svg'

const github = 'https://github.com/rameshraj2118'
const email = 'mailto:rameshraj2118@gmail.com'
const projects = [
  ['SocialSync','SocialSync','Schedule and publish posts, manage connected accounts and compare performance with interactive charts.','React · Flask · SQLite · Chart.js',null,'travel'],
  ['Multimodal RAG System','Multimodal-RAG','Search documents, images and audio offline. Whisper transcribes recordings, CLIP connects images with text, and a language model answers questions using the results.','Python · FAISS · LLMs · Whisper · CLIP',rag,'rag'],
  ['SyntaxRoom','SAP','In this student assignment portal, teachers create classrooms and coding assignments. Students join with a six-character code and submit solutions in a built-in editor.','React · Flask · SQLite',null,'asset'],
]

function ProjectArt({repo,image}){
  if(image) return <img src={image} alt=""/>
  return <svg viewBox="0 0 300 170" aria-hidden="true" stroke="#211e19" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
    {repo==='SocialSync' ? <>
      <rect x="74" y="42" width="131" height="96" rx="12" fill="#fff9ed"/>
      <path d="M74 64H205M86 53h1m9 0h1m9 0h1"/>
      <path fill="#ff793f" d="M93 121V99h15v22zm26 0V86h15v35zm26 0V76h15v45z"/>
      <path fill="#ff6638" d="M178 25h46q10 0 10 10v31q0 10-10 10h-19l-17 14V76h-10q-10 0-10-10V35q0-10 10-10Z"/>
      <path stroke="none" fill="#fff9ed" d="M201 65C159 35 196 33 201 45C208 33 242 35 201 65"/>
    </> : <>
      <rect x="79" y="32" width="142" height="100" rx="9" fill="#fff9ed"/>
      <rect x="89" y="42" width="122" height="78" rx="4" fill="#292924"/>
      <path fill="#ff7136" d="M60 131h180l-9 11H69Z"/>
      <path fill="none" stroke="#fff9ed" strokeWidth="6" d="m128 67-16 14 16 14m44-28 16 14-16 14"/>
      <path stroke="#ff783b" strokeWidth="6" d="m157 60-14 42"/>
    </>}
  </svg>
}

function Header(){
  return <header><a className="logo" href="#top"><span>&lt; / &gt;</span> Ramesh Rajpurohit</a>
    <nav><a href="#work">Projects</a><a href="#skills">Skills</a><a href="#about">About</a><a className="outline" href="#contact">Contact ↘</a></nav></header>
}

function Hero(){
  return <section className="hero">
    <div><div className="label"><i/> Software developer</div>
      <h1>Ramesh<br/>Rajpurohit<span>.</span></h1>
      <p>Engineer by education. Developer by passion. Builder by mindset.</p>
      <div className="actions">
        <a className="primary" href="#work">View projects ↓</a>
        <a className="outline" href={resume} download>Download resume ↓</a>
      </div>
    </div>
    <img className="computer" src={computer} alt="Retro orange computer with a terminal prompt"/>
  </section>
}

const demos = {
  SocialSync: 'https://socialsync-jgu4.onrender.com/',
  SAP: 'https://sap-coral-eta.vercel.app/'
}

function Projects(){
  return <section id="work">
    <div className="heading"><h2>Selected projects<span>.</span></h2><a href={github+'?tab=repositories'}>All repositories ↗</a></div>
    <div className="grid">{projects.map(([name,repo,description,stack,image,color])=>
      <div className="project" key={repo}>
        <a href={github+'/'+repo}>
          <div className={'art '+color}><ProjectArt repo={repo} image={image}/></div>
          <h3>{name} ↗</h3>
        </a>
        <p>{description}</p><small>{stack}</small>
        {demos[repo] && <a className="outline demo" href={demos[repo]} target="_blank" rel="noopener noreferrer" aria-label={'Live demo of '+name}>Live demo ↗</a>}
      </div>)}</div>
    <MoreProjects/>
  </section>
}

function MoreProjects(){
  return <details className="more">
    <summary>More projects (4)</summary>
    <div className="grid">
      <article><h3>Asset Flow Management</h3><p>I led a team building an asset tracking and booking system for the Odoo Hackathon. We made the top 60.</p>
        <a href="https://hackathon-three-woad.vercel.app">Try the demo ↗</a></article>
      <article><h3>Loan Approval Prediction</h3><p>A machine learning project that estimates loan eligibility from applicant information.</p></article>
      <article><h3>Playify</h3><p>An offline desktop player for organizing and listening to local music, built with Python and PyQt5.</p></article>
      <article><h3>Expense Management Platform</h3><p>A tool for recording expenses, assigning user roles and routing requests for approval.</p></article>
    </div>
  </details>
}

function About(){
  return <section id="about">
    <h2>About me<span>.</span></h2>
    <p>I'm Ramesh, a full-stack developer and Computer Engineering student in Ahmedabad, Gujarat, India. I study at SAL Institute of Technology &amp; Engineering Research, affiliated with Gujarat Technological University (GTU). I expect to graduate in 2027.</p>
    <p>I like working on both sides of an app, from sketching a workflow in Figma to building the API behind it. My interest in AI led me to a different kind of design question. How can someone find an answer when they can't remember whether it was in a document, an image or a recording? That's the problem I tackled with my offline search assistant.</p>
    <p>My goal is to build software that stays reliable as more people use it. I'm exploring cloud computing, automation and SaaS product development, and I practice data structures and algorithms on LeetCode.</p>
    <div className="grid">
      <article><small>Freelance work</small><h3>Web design and development</h3><p>I design and build responsive websites for international clients.</p></article>
      <article><small>July 2026</small><h3>Python internship</h3><p>At Code Vibe Innovation, I built SyntaxRoom with React and Flask and deployed it on Vercel.</p></article>
      <article><small>Hackathons</small><h3>Odoo and Smart India</h3><p>I led a top 60 team at the Odoo Hackathon and helped develop a retrieval-augmented generation system for Smart India Hackathon.</p></article>
    </div>
    <p>Outside of coding, I enjoy photography, animation, creating content and editing videos. I'm also interested in entrepreneurship.</p>
    <p><strong>Languages</strong> · English, Hindi, Gujarati and Marwadi</p>
  </section>
}

function Skills(){
  const groups = [
    ['Programming languages', ['Python','JavaScript','C','Java']],
    ['Frontend', ['React.js','HTML5','CSS3','Tailwind CSS']],
    ['Backend', ['Flask','Node.js','REST APIs']],
    ['Databases', ['SQL','SQLite']],
    ['AI & machine learning', ['Scikit-learn','Pandas','NumPy','RAG','LLMs','FAISS']],
    ['Tools', ['Git','GitHub','Linux','VS Code','Figma']],
    ['Deployment', ['Vercel','Render']],
    ['CS fundamentals', ['DSA','OOP','DBMS','Operating systems','Computer networks']],
    ['Currently learning', ['TypeScript','Advanced React','Backend engineering','System design']]
  ]
  return <section id="skills">
    <h2>Tech I use<span>.</span></h2>
    <div className="grid">{groups.map(([title,items])=>
      <article key={title}><h3>{title}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>
    )}</div>
  </section>
}

function Contact(){
  function compose(event){
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = data.get('message') + '\n\n' + data.get('name') + '\n' + data.get('email')
    window.location.href = email + '?subject=Portfolio%20inquiry&body=' + encodeURIComponent(body)
  }
  return <section id="contact">
    <div><h2>Get in touch<span>.</span></h2>
      <p>I'm open to internships, full-time software engineering roles, freelance projects and technical collaborations.</p>
      <address>
        <a href={email}>rameshraj2118@gmail.com</a>
        <a href="tel:+919824321138">+91 98243 21138</a>
        <a href="https://www.linkedin.com/in/rameshraj2118">LinkedIn ↗</a>
        <a href={github}>GitHub ↗</a>
        <a href={resume} target="_blank" rel="noopener">View resume (PDF) ↗</a>
      </address>
    </div>
    <form onSubmit={compose}>
      <label>Your name<input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={80}/></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={160}/></label>
      <label>Message<textarea name="message" rows={5} required maxLength={1000}/></label>
      <button className="primary">Open email draft ↗</button>
      <p>Review and send the draft in your email app. If it doesn't open, email me directly.</p>
    </form>
  </section>
}

function App(){
  return <><Header/><main><Hero/><Projects/><Skills/><About/><Contact/></main>
    <footer>© Ramesh Rajpurohit <a href="#top">Back to top ↑</a></footer></>
}
createRoot(document.getElementById('root')).render(<App/>)



