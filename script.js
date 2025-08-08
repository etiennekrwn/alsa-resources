export function sendMail(){
    let parms ={
        name : getElementById("name").value,
        email : getElementById("email").value,
        product : getElementById("product").value,
        message : getElementById("message").value,


    }

    emailjs.send("service_hadwq5e","template_44dxugw",parms).then(Alert("Email Sent"))
}