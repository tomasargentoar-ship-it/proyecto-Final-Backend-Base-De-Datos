import "../styles/gameTable.css";

function gameTable(){
    return(

    <section>

    <div className="checkBoxs">

    <label className="checkBox">Total Games
    <input type="checkbox"/>
    </label>

    <label className="checkBox">Price
    <input type="checkbox"/>
    </label>

    <label className="checkBox">Genre
    <input type="checkbox"/>
    </label>

    </div>

    <div className="button">

    <button type="submit">+ Add Game</button>

    <button type="button"></button>    

    </div>

    <table className="tableGames">
        
    <thead>
    <tr>

    <th>Game</th>

    <th>Genre</th>

    <th>Price</th>

    <th>Release</th>

    <th>Status</th>

    <th>Actions</th>
    
    </tr>
    </thead>

    <tbody>
    <tr>

    <td></td>

    <td></td>

    <td></td>

    <td></td>

    <td>
    <span className="status"></span>
    </td>

    <td>
    <button type="button">🖊</button>
    <button type="button">🗑️</button>
    </td>

    </tr>
    </tbody>

    </table>

    </section>

    )
}

export default gameTable;