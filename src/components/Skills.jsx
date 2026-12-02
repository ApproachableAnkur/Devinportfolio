import { skillCategories } from '../data/portfolio';
import { getIcon } from './icons';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <SectionHeading
          eyebrow="Technical Skills"
          title="My Toolkit"
          subtitle="Technologies and tools I use to build robust automation, backend services and AI-powered solutions."
        />

        <div className="skills__grid">
          {skillCategories.map((category, i) => {
            const CategoryIcon = getIcon(category.icon);
            return (
              <Reveal key={category.title} className="card skills__card" delay={(i % 3) * 100}>
                <div className="skills__card-header">
                  <span className="icon-badge">
                    <CategoryIcon />
                  </span>
                  <h3>{category.title}</h3>
                </div>
                <ul className="skills__list">
                  {category.skills.map((skill) => {
                    const SkillIcon = getIcon(skill.icon);
                    return (
                      <li key={skill.name} className="skills__item">
                        <SkillIcon aria-hidden="true" />
                        <span>{skill.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
