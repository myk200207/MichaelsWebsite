import  {useState} from 'react'
import UvaUTS from '@/assets/UvaUTS.png';
import MyModal from './Modal.jsx'; 
import congress from '@/assets/congress.jpg';
import wordle from '@/assets/wordle.png'
import catalog from '@/assets/catalog.png'
import website from '@/assets/website.png'

const Projects = () => {
  const [modalShow,setModalShow] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [githubLink , setGithubLink] = useState("");
  const handleShow = (title, description,githubLink) => { 
      setModalShow(true);
      setTitle(title);
      setDescription(description);
      setGithubLink(githubLink);
  }
  const handleClose = () => {setModalShow(false)}
 
  return (
    <section className="h-auto min-h-screen p-20 mt-40" id="ProjectPage">
      <div className="container text-center flex flex-col gap-5">
        <div className="flex flex-col justify-center items-center">
          <h1 className="font-bold text-5xl">Projects</h1>
          <br />
          <p>A few of my projects</p>
        </div>

        <div className="grid grid-cols-[auto] sm:grid-cols-[auto_auto] lg:grid-cols-[auto_auto_auto] justify-center items-center gap-1 relative">
          <div
            className="cursor-pointer rounded-md h-60 w-60 bg-cover bg-center hover:scale-110 hover:z-10 trasition-transform duration-300 ease-in-out "
            style={{
              backgroundImage: `url(${website})`,
            }}
            onClick={() =>
              handleShow(
                "Personal Website",
                "This is the third version of my personal website. I built my first two websites using HTML, CSS, JavaScript, and Bootstrap. For this version, I expanded my skill set by incorporating React, Shadcn, and Tailwind CSS to create a more modern and responsive experience.",
                "https://github.com/myk200207/personalwebsite"
              )
            }
          ></div>

          <a
            className="cursor-pointer rounded-md h-60 w-60 bg-cover bg-center hover:scale-110 hover:z-10 trasition-transform duration-300 ease-in-out "
            onClick={() =>
              handleShow(
                "UVA UTS Bus Route",
                "I developed a command-line application that allows users to search for bus routes and find buses that travel to specific stops. Using JSON data from UVA's transit website, I implemented the logic to process bus routes, stops, and schedules, making it easier for users to navigate the university's transit system.",
                "https://github.com/myk200207/UVA-busline"
              )
            }
          >
            <img className=" rounded-md w-60 h-60 object-cover" src={UvaUTS} />
          </a>
          <a
            className="cursor-pointer rounded-md h-60 w-60 bg-cover bg-center hover:scale-110 hover:z-10 trasition-transform duration-300 ease-in-out "
            onClick={() =>
              handleShow(
                "US Government Apportionment",
                "For a class project, I developed a command-line application that allows users to compare three historical congressional apportionment methods: Jefferson's, Hamilton's, and Adams's methods. The application demonstrates how each method distributes congressional seats among states and how those differences can affect state representation and political influence in the House of Representatives.",
                "https://github.com/myk200207/Apportionment"
              )
            }
            href="#portfolio1"
          >
            <img
              className="rounded-md  w-60 h-60 object-cover"
              src={congress}
            />
          </a>
          <a
            className="cursor-pointer rounded-md h-60 w-60 bg-cover bg-center hover:scale-110 hover:z-10 trasition-transform duration-300 ease-in-out "
            onClick={() =>
              handleShow(
                "Wordle Game",
                "I developed a replica of the popular Wordle game using Java, JavaFX, Scene Builder, and Gradle. Through this project, I strengthened my understanding of object-oriented programming and learned how to better organize and modularize code by breaking the application into reusable components.",
                "https://github.com/myk200207/WordleReplica"
              )
            }
          >
            <img className=" rounded-md w-60 h-60 object-cover" src={wordle} />
          </a>
          <a
            className="cursor-pointer rounded-md h-60 w-60 bg-cover bg-center hover:scale-110 hover:z-10 trasition-transform duration-300 ease-in-out "
            onClick={() =>
              handleShow(
                "Uva Catalog",
                "I developed a course catalog application that allows UVA students to search for and explore available classes. I used UML diagrams to design the application's structure and gained experience implementing object-oriented programming concepts, particularly bidirectional relationships between classes. The application was built using Java and Gradle.",
                "https://github.com/myk200207/UvaCatalog"
              )
            }
          >
            <img className="rounded-md  w-60 h-60 object-cover" src={catalog} />
          </a>
        </div>
      </div>
      <MyModal
        show={modalShow}
        onHide={handleClose}
        title={title}
        description={description}
        githublink={githubLink}
      />
    </section>
  );
}

export default Projects
