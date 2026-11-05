const User = document.getElementById("Username");
const Btn = document.getElementById("CreateBtn");


Btn.addEventListener("click", function() {
    if(User.value.length > 3) {
        localStorage.setItem("Username", User.value);
        alert("A new user has been registered in the localstorage: ", localStorage.getItem("Username"))
    }
    else {
        alert("No user was created. A username has to contain atleast 4 characthers")
    }

    
});

User.addEventListener("keypress", function(){
    console.log(User.value.length)
})
