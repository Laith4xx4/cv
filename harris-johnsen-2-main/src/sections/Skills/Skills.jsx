import styles from './SkillsStyles.module.css';
import checkMarkIconDark from '../../assets/checkmark-dark.svg';
import checkMarkIconLight from '../../assets/checkmark-light.svg';
import SkillList from '../../common/SkillList';
import { useTheme } from '../../common/ThemeContext';

function Skills() {
  const { theme } = useTheme();
  const checkMarkIcon = theme === 'light' ? checkMarkIconLight : checkMarkIconDark;

  return (
    <section id="skills" className={styles.container}>
      <h1 className="sectionTitle">Skills</h1>
      <div className={styles.skillList}>
        <SkillList src={checkMarkIcon} skill="HTML" />
        <SkillList src={checkMarkIcon} skill="CSS" />
        <SkillList src={checkMarkIcon} skill="JavaScript" />
        <SkillList src={checkMarkIcon} skill="TypeScript" />
        {/* <SkillList src={} skill="Node" /> */}
      </div>
      <hr />
      <div className={styles.skillList}>
        <SkillList src={checkMarkIcon} skill="React" />
        {/* <SkillList src={checkMarkIcon} skill="Angular" /> */}
        {/* <SkillList src={checkMarkIcon} skill="Vue" /> */}
        <SkillList src={checkMarkIcon} skill="Tailwind CSS" />
        <SkillList src={checkMarkIcon} skill="Bootstrap" />
      </div>
      <hr />
      <div className={styles.skillList}>
        {/* <SkillList src={checkMarkIcon} skill="Redux" />
        <SkillList src={checkMarkIcon} skill="Webpack" />
        <SkillList src={checkMarkIcon} skill="Git" />
        <SkillList src={checkMarkIcon} skill="Jest" /> */}
        <SkillList src={checkMarkIcon} skill="Flutter" />
        <SkillList src={checkMarkIcon} skill="C#" />
        <SkillList src={checkMarkIcon} skill="Java" />
        {/* <SkillList src={checkMarkIcon} skill="Python" /> */}
        <SkillList src={checkMarkIcon} skill="SQL" />
        <SkillList src={checkMarkIcon} skill="Git" />
        <SkillList src={checkMarkIcon} skill="GitHub" />
        </div>
        <hr />
        <div className={styles.skillList}>
        <SkillList src={checkMarkIcon} skill="VS Code" />
        {/* <SkillList src={checkMarkIcon} skill="WebStorm" /> */}
        <SkillList src={checkMarkIcon} skill="Visual Studio" />
        <SkillList src={checkMarkIcon} skill="Visual Studio Code" />
          <SkillList src={checkMarkIcon} skill="Microsoft Office" />
          <SkillList src={checkMarkIcon} skill="Android Studio" />
          <SkillList src={checkMarkIcon} skill="Postman" />
        </div>
        <hr />
        <div className={styles.skillList}>
          <SkillList src={checkMarkIcon} skill="Windows" />
          <SkillList src={checkMarkIcon} skill="TOEFL 1" />
          <SkillList src={checkMarkIcon} skill="sql server" />
          
          {/* <SkillList src={checkMarkIcon} skill="TOEFL 2" />
          <SkillList src={checkMarkIcon} skill="TOEFL 3" />
          <SkillList src={checkMarkIcon} skill="TOEFL 4" />
          <SkillList src={checkMarkIcon} skill="TOEFL 5" />
          <SkillList src={checkMarkIcon} skill="TOEFL 6" />
          <SkillList src={checkMarkIcon} skill="TOEFL 7" />
          <SkillList src={checkMarkIcon} skill="TOEFL 8" />
          <SkillList src={checkMarkIcon} skill="TOEFL 9" />
          <SkillList src={checkMarkIcon} skill="TOEFL 10" />
          <SkillList src={checkMarkIcon} skill="TOEFL 11" />
          <SkillList src={checkMarkIcon} skill="TOEFL 12" />
     */}
      </div>
    </section>
  );
}

export default Skills;
