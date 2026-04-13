import { Helmet, HelmetProvider } from "react-helmet-async";
import react_icon from "../../assets/icons/react_icon.svg";
import html_icon from "../../assets/icons/html_icon.svg";
import css_icon from "../../assets/icons/css_icon.svg";
import js_icon from "../../assets/icons/js_icon.svg";
import tailwind_icon from "../../assets/icons/tw-icon.svg";
import python_icon from "../../assets/icons/python-5.svg";

function About() {
  const techStack = [
    html_icon,
    css_icon,
    js_icon,
    react_icon,
    tailwind_icon,
    python_icon,
  ];

  return (
    <HelmetProvider>
      <Helmet>
        <title>Aashikant Kumar | About</title>
      </Helmet>
      <div className="flex flex-col items-center justify-center gap-y-12 p-8 text-textColor xl:gap-y-16">
        <div className="flex flex-col items-center gap-x-32 xl:flex-row">
          <div className="xl:order-2">
            <div className="box mx-auto border-4 border-accentColor xl:h-[350px] xl:w-[350px]"></div>
          </div>
          <div className="mt-8 xl:mt-0">
            <h1 className="text-center text-4xl font-extrabold leading-tight text-white xl:text-left xl:text-6xl">
              Software <br /> Development Intern
            </h1>
            <h2 className="mt-4 text-center text-xl font-medium text-slate-300 xl:text-left">
              Hi, I'm Aashikant Kumar. <br className="hidden xl:block" />
              CS & Business Systems student at IEM. 📍
            </h2>
            <div className="mt-8 flex justify-center xl:justify-start">
              <a
                href="https://drive.google.com/file/d/1NFxQw2O0I8NRsvIwPWTeXNsytA9dabEu/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-xl border-2 border-accentColor bg-accentColor/10 px-6 py-3 font-bold text-accentColor transition-all hover:scale-105 hover:bg-accentColor hover:text-white hover:shadow-lg hover:shadow-accentColor/40"
              >
                View Resume
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-6xl space-y-12">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold tracking-wide text-accentColor xl:text-3xl">
              About Me
            </h2>
            <div className="space-y-4 rounded-xl bg-black/20 p-6 text-lg leading-relaxed text-slate-300 shadow-sm outline outline-1 outline-white/5 xl:text-xl">
              <p>
                I specialize in building high-performance, scalable web applications that merge technical rigor with immersive user experiences. My expertise lies in modern frontend architectures—specifically <strong>React 19, Vite, and TypeScript</strong>—complemented by a strong foundation in backend technologies like <strong>Node.js and Spring Boot</strong>.
              </p>
              <p>
                Driven by a background in both Business Systems and Advanced Computing, I bridge the gap between complex technical requirements and actionable business insights. I am constantly exploring the latest in Machine Learning and DevOps to build the next generation of web software.
              </p>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-wide text-accentColor xl:text-3xl">
                Technical Philosophy
              </h2>
              <div className="space-y-4 rounded-xl bg-black/20 p-6 text-lg leading-relaxed text-slate-300 shadow-sm outline outline-1 outline-white/5">
                <p>
                  I believe that performance and aesthetics should coexist. During my internship at Big Line Media, I architected a Single Page Application (SPA) using Atomic Design principles, achieving significant performance gains through advanced code-splitting and lazy loading.
                </p>
                <ul className="list-inside list-disc space-y-2 text-base text-slate-400">
                  <li>
                    <strong className="text-slate-200">Immersive Interfaces:</strong> Engineering futuristic UIs with Tailwind CSS 4, Three.js, and Framer Motion.
                  </li>
                  <li>
                    <strong className="text-slate-200">Real-Time Systems:</strong> Developing low-latency features using WebSockets for instant data synchronization.
                  </li>
                  <li>
                    <strong className="text-slate-200">Intelligent Solutions:</strong> Integrating ML/NLP with tools like Langchain and TensorFlow to build smarter applications.
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-2xl font-bold tracking-wide text-accentColor xl:text-3xl">
                  Core Competencies
                </h2>
                <div className="rounded-xl bg-black/20 p-6 text-lg leading-relaxed text-slate-300 shadow-sm outline outline-1 outline-white/5">
                  <ul className="space-y-3">
                    <li className="flex gap-2">
                      <span className="text-accentColor">▸</span>
                      <span>
                        <strong className="text-white">Languages:</strong> Java, Python, JavaScript, HTML/CSS
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-accentColor">▸</span>
                      <span>
                        <strong className="text-white">Databases:</strong> PostgreSQL, MySQL, MongoDB
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-accentColor">▸</span>
                      <span>
                        <strong className="text-white">Security:</strong> Secure JWT authentication & protected routes
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-xl font-bold text-accentColor xl:text-2xl">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-4">
                  {techStack.map((item, i) => {
                    return (
                      <img
                        className="h-14 w-14 cursor-pointer rounded-xl bg-white/5 p-2 shadow-lg transition-transform hover:scale-110 hover:shadow-accentColor/50"
                        key={i}
                        src={item}
                        alt="tech-stack"
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HelmetProvider>
  );
}

export default About;
