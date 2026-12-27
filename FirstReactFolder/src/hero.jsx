
function HeroSection(){

    return(
        <>
        <div id="heroContainer">
            <div id="heroLeft">
                <h3>Hello, I'm</h3>
                <h1>JOHN AXEL B. DE LEON</h1>
                <p>I'm a second-year IT student. I have experience in web development and basic web design.</p>
                <div id="buttonContainer">
                    <button id="projectButton"><a href="#projectContainer">Projects</a></button>
                    <button id="getcontactButton" className="btn"><a href="#contactContainer">Get my Contact</a></button>
                </div>
            </div>
            <div id="heroRight">
                <div id="mainImgContainer">
                    <img id="mainImg" src="/public/mainImg.png" alt="My Profile"/>
                </div>
                
            </div>
        </div>
        </>
    );
}

export default HeroSection