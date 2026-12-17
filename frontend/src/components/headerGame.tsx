import "../styles/headerGame.css";
import Logo from "../assets/logoHeader.webp";

function headerGame(){

    return(

    <section>

    <div className="logo">

    <img alt="Logo" src={Logo}/>

    </div>

    <div>

    <h2>Games Lab</h2>

    <h3>Game Archive</h3>

    </div>

    <label>
    <input type="text" placeholder="🔍︎ Search Games..."/>
    <span></span>
    </label> 

    <div className="button">

    <button type="button"></button>

    <a href=""> 
    <button type="button"></button>
    </a>

    </div> 
    
    </section> 

    )

}

export default headerGame;