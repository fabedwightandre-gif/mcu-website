// Footer Date
let currentDate = new Date();

document.getElementById("date").innerHTML =
"Last Updated: " + currentDate.toDateString();


// Hide Header on Scroll Down
let previousScroll = window.pageYOffset;

window.onscroll = function () {

    let currentScroll = window.pageYOffset;

    if (previousScroll > currentScroll) {
        // Scrolling up
        document.querySelector("header").style.top = "0";
    } else {
        // Scrolling down
        document.querySelector("header").style.top = "-100px";
    }

    previousScroll = currentScroll;
}