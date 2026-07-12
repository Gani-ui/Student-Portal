function showPage(pageId){


    let pages = document.querySelectorAll(".page");


    pages.forEach(function(page){

        page.style.display = "none";

    });



    document.getElementById(pageId).style.display = "block";


}



function login() {


    let username = document.getElementById("username").value;

    let password = document.getElementById("password").value;



    if (username.length>0 && password.length>0) {


        window.location.href = "dashboard.html";


    }


    else {


        document.getElementById("error").innerHTML =
            "Invalid Username or Password";


    }


}


function logout(){
    if(confirm("Are you sure you want to logout?")){
        window.location.href="index.html";
    }
}