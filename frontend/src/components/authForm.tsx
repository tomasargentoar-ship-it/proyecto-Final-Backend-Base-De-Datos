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
        <input type="text" value="Enter your User Name"/>
        </label>

        <label className="email">Email
        <input type="email" value="Enter your Email"/>
        </label>

        <label className="password">PassWord
        <input type="password" value="Enter your Password"/>
        </label>

        <button type="submit">Create</button>

        <a href="#sign">
        <button type="button">Do you have an account? Log in here</button>
        </a>

        </form>

        </section>



        <section className="formSign">
            
        <div className="encabezadoSign">

        <h2>Sign In</h2>

        <p>log in with your username to access the panel</p>

        </div>

        <form className="sign">

        <label className="email">Email
        <input type="email" value="Enter your Email"/>
        </label>

        <label className="password">PassWord
        <input type="password" value="Enter your Password"/>
        </label>

        <button type="submit">Sign</button>

        <a href="#auth">
        <button type="button">Dont You Have account? Create in here</button>
        </a>

        </form>

        </section>

    </section>
    
    )
}

export default AuthForm