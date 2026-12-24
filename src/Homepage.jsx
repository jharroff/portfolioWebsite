import projects from "./projects.json";
import NavbarButton from "./navbar/NavbarButton.jsx"
import './navbar/Navbar.css'

function ShowcaseBox({name, imagePath, link, tooltip}) {
  return (
    <>
      {/* 2. Add shrink-0 so the boxes keep their w-20 width instead of squishing */}
      <a href={link}
         className="w-20 h-20 shrink-0 transition-transform duration-300 ease-in-out m-2 hover:scale-110 flex flex-col items-center"
         target="_blank"
         >
        <div className="flex h-16 w-16 items-center justify-center">
          <img 
            className="w-14 h-14 object-contain"
            src={imagePath}
            onError={({ currentTarget }) => {
              currentTarget.onerror = null; // prevents looping
              currentTarget.src=import.meta.env.BASE_URL + "imageNotFound.svg";
            }}>
          </img >
        </div>
        <p className="w-full text-center text-sm mt-2 text-white">{name}</p>
      </a>
    </>
  )
}

function ProjectBox({id}) {
  console.log(projects[id])
  return (
<a href={projects[id]["link"]}
       className="group transition-transform duration-300 ease-in-out m-2 hover:scale-102 flex flex-col items-center w-full lg:w-auto"
       target="_blank"
    >
      <div className="outline-3 bg-container outline-solid outline-unactive w-full lg:w-207 rounded-[1px] transition-all duration-300 ease-in-out hover:outline-4 hover:outline-highlight">
        <h1 className="font-bold text-white text-center text-3xl group-hover:text-highlight transition-transform ease-in-out duration-300">{projects[id]["title"]}</h1>
        <div className="flex flex-col lg:flex-row items-center">
          <img 
            src={import.meta.env.BASE_URL + "projectImages/" + id + ".png"}
            className="aspect-video w-[calc(100%-2.5rem)] max-w-75 lg:w-75 m-5 rounded-[3px] outline outline-3 outline-unactive group-hover:outline-highlight transition-trasnform duration-300"></img>
          <div className="flex flex-col">
            <p className="text-white m-4">{projects[id]["description"]}</p>
            <div className="flex flex-wrap justify-center">
              {projects[id]["skills"].map(p => (
                <span className="bg-unactive px-2 py-1 rounded-[15px] text-sm transition-all duration-300 ease-in-out text-white m-1 hover:scale-110 group-hover:bg-highlight">{p}</span>
              ))}
            </div>
          </div>
      </div>
      </div>
    </a>
  )}

function Homepage() {
  const grid_style_base = "h-full flex justify-center items-center text-center bg-container text-default-text rounded-[1px] outline-3 outline-solid outline-unactive transition-all duration-300 ease-in-out hover:outline-4 hover:outline-highlight hover:scale-102";
  return (
    <div id="top" className="scroll-mt-20 justify-center items-center">
      <div className="hidden flex justify-center items-center">
        <img className="w-36 hover:scale-110 transition-transform duration-300 ease-in-out" src={import.meta.env.BASE_URL + "favicon.png"}></img>
      </div>
      <div className="flex justify-center items-center">
        <h2 className="group text-center block text-4xl margin m-5 text-white">Hello! I'm <span className="group-hover:text-highlight transition-all duration-300 ease-in-out font-bold">Joshua Harroff</span></h2>
      </div>
      <div className="flex justify-center items-center">
        <div className="grid grid-cols-[22rem] lg:grid-cols-[repeat(4,12rem)] lg:auto-rows-[12rem] auto-rows-[18rem] justify-center gap-5 text-white">
          {/* Item 1: Bio */}
          <div className="animate-slide-in [--slide-start-x:-50px] lg:col-span-3 lg:row-start-1" >
            <div className={`${grid_style_base}`}>
              <p className="text-xl p-5">
                Hello! I'm Joshua Harroff, a current Purdue student and aspiring Software Engineer. I'm a full stack developer who enjoys exploring and learning new things. Outside of CS, I enjoy traveling, biking, playing board games, and random adventures.
              </p>
            </div>
          </div>

          {/* Item 2: Profile Pic */}
          <div className={"animate-slide-in [--slide-start-x:50px] lg:[--slide-start-x:0px] lg:[--slide-start-y:-50px] [animation-delay:0.1s] lg:col-start-4 lg:row-start-1"}>
            <div className={`${grid_style_base} overflow-hidden`}>
              <img className="h-full max-w-full object-cover overflow-hidden scale-175 -translate-y-5" src={import.meta.env.BASE_URL + "profilePic.JPG"}></img>
            </div>
          </div>

          {/* Item 3: Landscape Picture */}
          <div className={"animate-slide-in row-start-4 lg:row-start-2 [--slide-start-x:50px] lg:[--slide-start-x:0px] lg:[--slide-start-y:50px] [animation-delay:0.3s] lg:col-start-1"}>
            <div className={`overflow-hidden ${grid_style_base}`}>
              <img className="h-full max-w-full object-cover overflow-hidden scale-300 translate-y-20 -translate-x-10" src={import.meta.env.BASE_URL + "landscape.jpg"}></img>
            </div>
          </div>

          {/* Item 4: Skils container */}
          <div className="animate-slide-in row-start-3 lg:row-start-2 [--slide-start-x:-50px] lg:[--slide-start-x:50px] [animation-delay:0.2s] lg:col-start-2 lg:col-span-3">
            <div className={`${grid_style_base} flex flex-col justify-center overflow-hidden`}>
              <h2 className="text-2xl font-bold text-white text-center mb-2">Skills</h2>
              <div className="w-full overflow-hidden flex justify-start">
                <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
                  {["Java", "Python", "Git", "C", "Godot", "Linux", "React", "Java", "Python", "Git", "C", "Godot", "Linux", "React"].map((p, i) => (
                    <ShowcaseBox 
                      key={`${p}-${i}`}
                      name={p} 
                      imagePath={import.meta.env.BASE_URL + "skillsIcons/" + p + ".svg"}/>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center">
        <div className="flex w-[22rem] lg:w-full flex-col justify-center items-center m-4">
          <h1 id="projects" className="font-bold text-4xl center text-white scroll-mt-16"> Projects </h1>
          {["boilerMenus", "pantryPlanners", "beaverBattles", "spacedOut"].map(p=> (
            <ProjectBox
              id={p}/>
          ))}
        </div>
      </div>
      <div className="w-full">
        <div className="flex items-center justify-center">
          <NavbarButton pageTitle={"View All Projects"} link="/projects"/>
        </div>
      </div>
      <br />
      <br />
      <br />
    </div>
  )
}

export default Homepage
