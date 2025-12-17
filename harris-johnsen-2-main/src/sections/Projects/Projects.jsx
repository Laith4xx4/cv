import styles from './ProjectsStyles.module.css';
import coderz from '../../assets/coderz.jpg';
import school from '../../assets/school.jpg';
import THEARBARBER from '../../assets/Barber.jpeg';
// import fitLift from '../../assets/fitlift.png';
import ProjectCard from '../../common/ProjectCard';

function Projects() {
  return (
    <section id="projects" className={styles.container}>
      <h1 className="sectionTitle">Projects</h1>
      <div className={styles.projectsContainer}>
        <ProjectCard
          src={coderz}
          link="https://glowing-kheer-38355f.netlify.app/"
          h3="Coderz"
          p="Streaming App"
        />
        <ProjectCard
          src={school}
          link="https://github.com/Laith4xx4/taskcoderz-2"
          h3="School-Management-System"
          p="School Management System"
        />
        <ProjectCard
          src={THEARBARBER}
          link="https://github.com/Laith4xx4/THEARBARBER"
          h3="THEARBARBER"
          p="Barber Shop"
        />
        {/* <ProjectCard
          src={fitLift}
          link="https://github.com/Laith4xx4/FitLift-Fitness-App"
          h3="FitLift-Fitness App"
          p="Fitness App"
        /> */}
      </div>
    </section>
  );
}

export default Projects;
