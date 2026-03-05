// import { Component } from "react";
// import "./Register.css";
// class Register extends Component{
//     constructor(){
//         super();
//         this.state={
//             username:'',
//             age:'',
//             date:''
//         };
//     }
//     onformSubmit=(event)=>{
//         alert(this.state.username+""
//             +this.state.age+""
//             +this.state.date );
//             event.preventDefault();
//     }
//     changeState=(event)=>{
//         this.setState({
//             [event.target.name]:event.target.value
//         })
//     }
//     changeUsername=(event)=>{
//         this.setState({
//             username:event.target.value
//         })
//     }
//     render(){
//         return(<div style={{textAlign:'center', marginTop:'150px'}}>
//             <form onSubmit={this.onformSubmit}>
//                 <h1>Form</h1>
//                 <label>Username:</label>
//                 <input type='text' name='username'
//                 value={this.state.username} onChange={this.changeState}/><br></br>
//                 <label>Age:</label>
//                 <input type='number' name='age'
//                 value={this.state.age} onChange={this.changeState}/><br></br>
//                 <label>Date</label>
//                 <input type="date" name='d1' 
//                 value={this.state.date} onChange={this.changeState}/><br></br>
//                 <button type="submit">Book</button>
//                 <button type='reset'>Cancel</button>
//             </form>
//         </div> )
//     }
// }
// export default Register;

import "./Register.css";
import { Component } from "react";

class Register extends Component {
    constructor() {
        super();
        this.state = {
            username: '',
            age: '',
            date: ''
        };
    }

    onformSubmit = (event) => {
        event.preventDefault();
        alert(
            `Username: ${this.state.username}
Age: ${this.state.age}
Date: ${this.state.date}`
        );
    }

    changeState = (event) => {
        this.setState({
            [event.target.name]: event.target.value
        });
    }

    handleReset = () => {
        this.setState({
            username: '',
            age: '',
            date: ''
        });
    }

    render() {
        return (
            <div className="container">
                <form className="form-card" onSubmit={this.onformSubmit}>
                    <h2>Register Form</h2>

                    <div className="input-group">
                        <label>Username</label>
                        <input
                            type="text"
                            name="username"
                            value={this.state.username}
                            onChange={this.changeState}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Age</label>
                        <input
                            type="number"
                            name="age"
                            value={this.state.age}
                            onChange={this.changeState}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Date</label>
                        {/* FIXED name="date" */}
                        <input
                            type="date"
                            name="date"
                            value={this.state.date}
                            onChange={this.changeState}
                            required />
                    </div>

                    <div className="button-group">
                        <button type="submit" className="btn-primary">
                            Book
                        </button>
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={this.handleReset}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        );
    }
}

export default Register;
