
function HeroSection(){

    return(
        <>
        <div id="heroContainer">
            <div id="heroLeft">
                <h3>Hello, I'm</h3>
                <h1>JOHN AXEL B. DE LEON</h1>
                <p>I'm a second-year IT student. I have experience in web development and basic web design.</p>
                <div id="buttonContainer">
                    <button id="projectButton">Projects</button>
                    <button id="getcontactButton" className="btn">Get my Contact</button>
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