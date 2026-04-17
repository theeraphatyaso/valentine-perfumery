// for slide the menu in HomePage
const wrapper = document.querySelector(".sliderWrapper");
const menuItems = document.querySelectorAll(".menuItem");


menuItems.forEach((item, index) => {
    item.addEventListener ("click", () => {
        wrapper.style.transform=`translateX(${-100 * index}vw)`;
        setLabelColor(index);
    });
})

// for starter color menuItem in Homepage
const starterMenuItems = document.getElementById(`starterMenuItem`);
starterMenuItems.classList.toggle("menuItemSyleChanged");

var indexOfColor = 0;
function setLabelColor(index) {
    if(indexOfColor != index) {
        menuItems[indexOfColor].classList.replace("menuItemSyleChanged", "menuItem");
        menuItems[index].classList.add("menuItemSyleChanged");
        indexOfColor = index;
    } else {
        indexOfColor = index;
        menuItems[index].classList.add("menuItemSyleChanged");
    }
}

// for showing popup policy
let divOfPopup = document.getElementById(`forShowingPopupInJS`);
let divOfPopupBlur = document.getElementById(`background-popup`);
function popupPolicy() {
    divOfPopup.style.opacity = 1;
    divOfPopup.style.visibility = "visible";    
    divOfPopupBlur.style.opacity = 1;
    divOfPopupBlur.style.visibility = "visible";
}

function closePopupPolicy() {
    divOfPopup.style.opacity = 0;
    divOfPopup.style.visibility = "hidden";
    divOfPopupBlur.style.opacity = 0;
    divOfPopupBlur.style.visibility = "hidden";
}

// for Coming Soon Project
/*
function comingSoonHoverIn(x) {
    x.
    //id.innerHTML = `Coming Soon!`;
}

function comingSoonHoverOut(x) {
    //let text = id.textContent; 
    //id.innerHTML = text;
}
*/

//
var MainImg = document.getElementById("MainImg");
var smallimg = document.getElementsByClassName("small-img");

smallimg[0].onclick = function () {
    MainImg.src = smallimg [0].src;
}
smallimg[1].onclick = function () {
    MainImg.src = smallimg [1].src;
}
smallimg[2].onclick = function () {
    MainImg.src = smallimg [2].src;
}
smallimg[3].onclick = function () {
    MainImg.src = smallimg [3].src;
}