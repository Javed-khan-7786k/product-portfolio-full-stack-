import { useState } from "react";

function Contact(){
  const  [Name,setName]=useState("")
  const  [MailId,setMailId]=useState("")
  const  [MSG,setMSG]=useState("")






  const validateForm = () => {
    // 1. Name Empty Check
    if (Name.trim() === "") {
      alert("Please enter name!..");
      return false;
    }

    // 2. Name Alphabet Check (No digits)
    if (/\d/.test(Name)) {
      alert("Please enter name in alphabets!..");
      return false;
    }

    // 3. Name Length Check
    if (Name.length < 3) {
      alert("Please enter name more than 3 characters!..");
      return false;
    }

    // 4. Email Regex Validation
    const email = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
    if (!email.test(MailId)) {
      alert("Invalid email!");
      return false;
    }

    // 5. Message Length Check
    if (MSG.length < 20) {
      alert("Please enter message more than 20 characters!..");
      return false;
    }
    alert(`Name :${Name}\nGmail :${MailId}\nMasssge :${MSG}`)
    return true;
  };


  return(  
  <section className=" mt-5 bg-light p-5 ">
    <div className="container-fluid">
      <div className="row">
        <div className="col-lg-12 text-center mb-3">
          <h1 className="display-3 text-capitalize text-warning">contact us</h1>
          <p className="lead text-secondary">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem id libero
            optio.</p>
        </div>
      </div>
    </div>
    <div className="row justify-content-center">
      <div className="col-lg-6 col-md-8 col-sm-10 ">
        <div className="text-center  text-secondary">
          <h2>Got question ?</h2>
          <p>Satty connected</p>
        </div>
        <form className="text-muted">
          <div className="form-group">
            <label form="name"> Name</label>
            <input type="text" id="name" className="form-control" onChange={(e)=>{
                setName(e.target.value)
            }}/>
            
          </div>
          <div className="form-group">
            <label form="email"> Email</label>
            <input type="text" className="form-control" id="email" onChange={(e)=>{
                setMailId(e.target.value)
            }}/>
          </div>
          <div className="form-group">
            <label form="messsage"> Message</label>
            <textarea title="text" className="form-control" rows={3} id="msg" onChange={(e)=>{
                setMSG(e.target.value)
            }}></textarea>
          </div>
          {/* <button className="btn btn-outline-warning btn-block" type="submit" id="submit" onClick={()=>{
            alert(`Name :${Name}\nGmail :${MailId}\nMasssge :${MSG}`)

          }}>Submit</button> */}
          <button className="btn btn-outline-warning btn-block" type="submit" id="submit" onClick={validateForm}>Submit</button>
        </form>
      </div>
    </div>
  </section>
  )
}
export default Contact;
