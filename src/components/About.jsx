
import AboutMePhoto from '@/assets/secondphoto.jpg'
// import AboutMePhoto from '@/asset/aboutme.jpg'
const About = () => {
  return (
    <>
      <section id="AboutPage" className="h-auto min-h-screen  flex flex-row text-center text-white">
        <div className="flex flex-col flex-1 w-10 justify-center items-center px-20" >
          <h1 className="text-5xl font-bold mb-4">About Me</h1>
          <h2 className="text-2xl">Michael Kim</h2>
          <br />
          <p className="mb-3 xl:px-40">
            I proudly served in the United States Air Force as a medic, where I had the opportunity to work with the 55th Medical Group in Omaha, Nebraska, and the 367th Expeditionary Group in Doha, Qatar. These experiences shaped my perspective, strengthened my adaptability, and instilled in me a deep appreciation for service and collaboration.
          </p>

          <p className="mb-3 xl:px-40">
            Following my military service, I pursued my undergraduate education at the University of Virginia, where I completed my Bachelor of Science in Computer Science in just two years.
          </p>

          <p className="mb-3 xl:px-40">
            I am currently pursuing a Master of Science in Computer Science at the Georgia Institute of Technology, with a focus on artificial intelligence and machine learning.
          </p>

          <p className="mb-3 xl:px-40">
            Alongside my academic pursuits, I work as a software engineer and full-stack developer, where I continue to expand my technical expertise and apply my knowledge to developing software solutions.
          </p>
        </div>
        <div
          className="xl:flex flex-col flex-1 justify-center items-center pt-16 hidden "
          style={{ paddingTop: '4.5rem' }}
        >
          <img
            src={AboutMePhoto}
            alt="About Me"
            className="object-cover w-50 h-50"
            style={{ borderRadius: '25px' }}
          />
        </div>
      </section>
    </>
  );
};

export default About;