export const StyledForm = ()=>{
    return(
        <form className="contact-form">
            <label htmlFor="username">User name:</label>
            <input type="text" id="username" className="form-input"/>
            <br />
            <label htmlFor="email">User Email: </label>
            <input type="text" id="email" className="form-input" tabIndex="1"/>
        </form>
    )
}