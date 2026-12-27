import css from './assets/css.png';
import github from './assets/git.png';
import html from './assets/html.png';
import js from './assets/js.png';
import python from './assets/python.png';

function AboutSection(){

    return(
        <div id="aboutContainer">
            <div id="aboutLeft">
                <ul>
                    <li>Web Development</li>
                    <li>Web Design</li>
                    <li>Game Development</li>
                </ul>
            </div>
            <div id="aboutRight">
                <div id="aboutRightTop">
                    <h1>About Me</h1>
                    <p>I'm a 21-year-old IT student at Dalubhasaan ng Lungsod ng Lucena, interested in web development and web design. I enjoy building websites and learning through hands-on projects.</p>
                </div>
                <div id="aboutRightBottom">
                    <h3>Tech Stack:</h3>
                    <div id="techItems">
                        <div>
                            <img src={python} alt="Python" />
                            <p>Python</p>
                        </div>
                        <div>
                            <img src={js} alt="JavaScript" />
                            <p>JavaScript</p>
                        </div>
                        <div>
                            <img src={html} alt="HTML" />
                            <p>HTML</p>
                        </div>
                        <div>
                            <img src={css} alt="CSS" />
                            <p>CSS</p>
                        </div>
                        <div>
                            <img id='git' src={github} alt="Github" />
                            <p>Github</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AboutSection