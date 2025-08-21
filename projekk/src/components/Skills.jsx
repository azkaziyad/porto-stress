import React from 'react';
import { FaReact, FaHtml5, FaCss3Alt, FaJsSquare } from 'react-icons/fa';

const Skills = () => {
  return (
    <section>
      <h1>Skills</h1>
      <div className="skills">
        <div>
          <FaReact className="icon" />
          <p>React</p>
        </div>
        <div>
          <FaHtml5 className="icon" />
          <p>HTML</p>
        </div>
        <div>
          <FaCss3Alt className="icon" />
          <p>CSS</p>
        </div>
        <div>
          <FaJsSquare className="icon" />
          <p>JavaScript</p>
        </div>
      </div>
    </section>
  );
};

<section id="skills">
  <h2 className="fade-in">My Skills</h2>
  <div className="skills">
    <div className="skill-bubble">
      <i className="fab fa-html5"></i>
      <span>HTML</span>
    </div>
    <div className="skill-bubble">
      <i className="fab fa-css3-alt"></i>
      <span>CSS</span>
    </div>
    <div className="skill-bubble">
      <i className="fab fa-js"></i>
      <span>JavaScript</span>
    </div>
    <div className="skill-bubble">
      <i className="fab fa-react"></i>
      <span>React</span>
    </div>
  </div>
</section>

export default Skills;