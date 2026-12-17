import "../styles/authForm.css";


function AuthForm(){
    return(

    <section>

        <section className="formAuth">
        
        <div className="encabezadoAuth">

        <h2>Create Your User</h2>

        <p>Add yours details and create your user</p>

        </div>

        <form className="auth">

        <label className="username">User Name
        <input type="text" placeholder="Enter your User Name"/>
        </label>

        <label className="email">Email
        <input type="email" placeholder="Enter your Email"/>
        </label>

        <label className="password">Password
        <input type="password" placeholder="Enter your Password"/>
        </label>

        <button type="submit">Create</button>

        <a href="#sign">
        <button type="button">Do you have an account? Log in here</button>
        </a>

        </form>

        </section>

    </section>
    
    )
}

export default AuthForm;