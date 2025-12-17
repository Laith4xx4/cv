import styles from './FooterStyles.module.css';
import githubLight from '../../assets/github-light.svg';
import linkedinLight from '../../assets/linkedin-light.svg';
import githubDark from '../../assets/github-dark.svg';
import linkedinDark from '../../assets/linkedin-dark.svg';
import { useTheme } from '../../common/ThemeContext';

function Footer() {
  const { theme } = useTheme();
  const githubIcon = theme === 'light' ? githubLight : githubDark;
  const linkedinIcon = theme === 'light' ? linkedinLight : linkedinDark;
  return (
    <section id="footer" className={styles.container}>
      <p>
        &copy; 2024 Laith Yassen. <br />
        All rights reserved.
        <br />
        <a href="https://github.com/Laith4xx4" target="_blank">
          <img src={githubIcon} alt="Github icon" />
        </a>
        <a href="https://www.linkedin.com/in/laith-yassen-0aa45b388/" target="_blank">
          <img src={linkedinIcon} alt="Linkedin icon" />
        </a>
      </p>
    </section>
  );
}

export default Footer;
