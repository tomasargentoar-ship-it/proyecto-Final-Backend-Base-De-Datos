import "../styles/gameForm.css";

function gameForm(){

    return(

    <section>

    <div className="encabezado">

    <h2>Add Game</h2>

    </div>

    <form className="formGame">

    <label className="Title" >
    <input type="text" placeholder="Ej:Ark Survival Evolved"/>
    </label>  

    <label className="Genre">
    <input type="text" placeholder="Ej:Survival"/>
    </label>

    <label className="Price($)">
    <input type="number" placeholder="0.00"/>
    </label> 

    <label className="Release Date">
    <input type="Date"/>
    </label>

    <button type="button">Create Game</button>
        
    </form>

    </section>

    )

}

export default gameForm;