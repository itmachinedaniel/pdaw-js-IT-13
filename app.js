let emailinput = document.getElementById("register-email");
emailinput.addEventListener("input", (event) => {
    let email = event.target.value;
    let erroermes = document.getElementById("errormes_email")

    //The email must include "@" (.includes("@")) and must not start at the first position of the string (.indexOf) (it must start after the email name)
    if(email.includes("@") && email.indexOf("@") >= 1) {
        
        let emailsplit = email.split("@") //principal string split. Createad a variable that splits the string with "@", creating 2 elements
        console.log(emailsplit); //In the console, the "@" splits the string. It adds elements in the 'array'
        console.log(emailsplit.length); //It reads how many "@" are in the string

        //The second element in the array (after "@" split) reads if it has 3 elements (including "." and any character), and must include "." in the second element of the array 
        if (emailsplit[1].length >= 3 && emailsplit[1].includes(".")) {
            let domainsplit = emailsplit[1].split("."); //secondary string split. Created a variable that splits the string with "." in the second element of the "emailsplit" array.
           // console.log(domainsplit); //shows the array with elements. In the console, the "." splits the string
            
            //The domainsplit[1].lenght displays the number of characters in the second element of the array, the domainsplit[0].lenght displays the number of characters in the first element of the array, ... , and domainsplit.length does not allow more than a "."
            if (domainsplit[1].length >= 1 && domainsplit[0].length >= 1 && emailsplit.length <= 2 &&  domainsplit.length <= 2) {
                console.log("domeniu valabil");

                console.log(domainsplit[1].length); //displays the number of characters in the second element of the array [1]
                console.log(domainsplit[1]); //reads the second element of the array (Why [1]? Because if [0], it reads the first element)
                console.log(domainsplit.length) //shows the number of elements (the "." splits)
                console.log(domainsplit) //shows the array with elements
                
                erroermes.textContent =  "";
                emailinput.style.border = "2px solid green";
            } else {
                emailinput.style.border = "2px solid red";
                erroermes.style.color = "red";
                erroermes.textContent = "Domeniul nu are nume, ai adaugat mai multe puncte sau nu are nume inainte de domeniu";
            }
        } else {
            erroermes.textContent = "Emailul nu are domeniul (ex: .com) sau are mai multe '@' "
            erroermes.style.color = "red";
            emailinput.style.border = "2px solid red";
        }
    } else {
        erroermes.textContent =  "Emailul trebuie să conțină @";
        erroermes.style.color = "red";
        emailinput.style.border = "2px solid red";
    }
});

let passwordinput = document.getElementById("register-password");
passwordinput.addEventListener("input", (event) => {
    let password = event.target.value;
    let errormespasw = document.getElementById("errormes_password")
    if (password.length < 8) {
        console.log("too short");
        errormespasw.style.display = "inline";
        passwordinput.style.border = "2px solid red";
    }
    else {
        console.log("long enough");
        errormespasw.style.display = "none";
        passwordinput.style.border = "2px solid green"
    }
})

let confpasswordinput = document.getElementById("register-conf_passw");
confpasswordinput.addEventListener("input", (event) => {
    let confpassw = event.target.value;
    let errormesconfpassw = document.getElementById("errormes_conf-passw");
    let password = document.getElementById("register-password").value;

    if (password == confpassw) {
        console.log("password matches");
        errormesconfpassw.textContent = "";
        confpasswordinput.style.border = "2px solid green";
    } else {
        console.log("password does not matches");
        errormesconfpassw.textContent = "Parolele nu coincid";
        errormesconfpassw.style.color = "red";
        confpasswordinput.style.border = "2px solid red";
    }
})

let checkbox = document.getElementById("terms-checkbox");
checkbox.addEventListener("input", (event) => {
    let accept_button = document.getElementById("butonas")

    if (checkbox.checked == true ) {
        accept_button.style.backgroundColor = "blue";
        console.log("checkbox checked");
    }  else {
        console.log("checkbox unchecked");
        accept_button.style.backgroundColor = "rgb(176, 176, 176)";
    }
})

// document.getElementById("confirm_account").innerHTML = "Contul " + email + " este gata. Spor la programare!"