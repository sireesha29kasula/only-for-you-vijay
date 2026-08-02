function no() {
    const btn = document.querySelectorAll("button")[1];

    let x = Math.random()*(window.innerWidth-200);
    let y = Math.random()*(window.innerHeight-300);

    btn.style.position = "absolute";
    btn.style.left = x+"px";
    btn.style.top = y+"px";
}


function showlove() {
    window.location.href = "name.html"
}

function submitlove() {

    let name = document.getElementById("name").value;

    if (name.toLowerCase() === "jaysiree") {
        window.location.href = "Yes.html";   // Your next page
    } else {
        document.getElementById("msg").innerHTML = "😉 enter correct name";
        document.getElementById("msg").style.color = "red";
    }

}

function sendmsg() {
    window.location.href = "images.html"
}