import Logo from "./logo";
import MenuItems from "./menu";

export default function Header(){
    return(
          <div className="header">
        <div className="navbar">
           <Logo color="red"/>
           <MenuItems/>
            <i className="fa fa-bars" id="menu-btn"></i>
        </div>
        <div className="section">
            <div className="content">
            <h1>Let every day start with a fresh cofee and a warm smile.</h1>
            <p>Coffee fuels the mind, warms the soul, and sparks a thousand ideas.  </p>
            <button><a href="contact.html" target="_blank">Order Now</a></button>
        </div>  
        </div>
    </div>
   
    )
}