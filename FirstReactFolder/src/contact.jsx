

function ContactSection(){


    return(
        <div id="contactContainer">
            <h1>Contact Section</h1>
            <div id="inputContainer">
                <div id="inputContainerTop">
                    <input type="text" placeholder="First Name:" />
                    <input type="text" placeholder="Last Name:"/>
                    <input type="text" placeholder="Mobile Number:"/>
                    <input type="email" placeholder="Email:"/>
                </div>
                <textarea name="message" id="messageInput" placeholder="Message:"></textarea>
            </div>
            <button id="submitBtn" className="btn">Submit</button>
        </div>
    );
}

export default ContactSection