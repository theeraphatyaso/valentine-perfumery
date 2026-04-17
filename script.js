/*const wrapper = document.querySelector(".sliderForShopWrapper");
const menuItems = document.querySelectorAll(".categories");

menuItems.forEach((item, index) => {
    item.addEventListener ("click", () => {
        wrapper.style.transform=`translateX(${-100 * index}vw)`;
        setLabelColor(index);
    });
})

const starterMenuItems = document.getElementById(`starterMenuItemForCategory`);
starterMenuItems.classList.toggle("categoriesSyleChanged");

var indexOfColor = 0;
function setLabelColor(index) {
    if(indexOfColor != index) {
        menuItems[indexOfColor].classList.replace("categoriesSyleChanged", "categories");
        menuItems[index].classList.add("categoriesSyleChanged");
        indexOfColor = index;
    } else {
        indexOfColor = index;
        menuItems[index].classList.add("categoriesSyleChanged");
    }
}
*/

// for showing popup policy (everypages)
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


// for execute code in specify page
var bodyPageId = document.body.id;
switch(bodyPageId) {
    case "PageOfSign":
        // in Password-Sign box
        const togglePassword = document.querySelector('#togglePassword');
        const password = document.querySelector('#passwordI');
        let i = 0;
        togglePassword.addEventListener('click', function () {
            if(i==0) {
                this.classList.remove("fa-eye");
                this.classList.toggle("fa-eye-slash");
                i=1;
            }else {
                this.classList.remove("fa-eye-slash");
                this.classList.toggle("fa-eye");
                i=0;
            }
            const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
            password.setAttribute('type', type);
        });

        let volumeOfAudio = document.getElementById("audioSign");
        volumeOfAudio.volume = 0.4;

        const backgroundS = document.getElementById(`backgroudTransparent`);
        for(let i=1; i<=500; i++) {
            let leftSnowy = Math.floor(Math.random() * backgroundS.clientWidth);
            let heightSnowy = Math.floor(Math.random() * backgroundS.clientHeight);
            let widthSnowy = Math.floor(Math.random() * 10);
            let durationSnowy = Math.floor((Math.random() * 5) + 5);
            let blurSnowy = Math.floor(Math.random() * 20);
            let div = document.createElement(`div`);
            div.classList.add(`snowy-effects`);
            div.style.left = leftSnowy + "px";
            div.style.top = heightSnowy + "px";
            div.style.width = widthSnowy + "px";
            div.style.height = widthSnowy + "px";
            div.style.filter = `blur(${blurSnowy}px)` 
            div.style.animationDuration = durationSnowy + "s";
            backgroundS.appendChild(div);
        }
    break;
    case "PageOfWeather":
        const wrapperWeather = document.querySelector(".sliderForShopWrapper");    
        var index = 1;
        function getIndex() {
            let getIndexNumber;
            getIndexNumber = index;
            index++;
            if(index == 4) {
                index = 0;
            }
            return getIndexNumber;
        }
        
        setInterval(() => {
            wrapperWeather.style.transform=`translateX(${-100 * getIndex()}vw)`;
        }, 10000);
    break;
    case "PageOfMainMenu":
        // Slide the perfume in HomePage
        const wrapperPerfume = document.querySelector(".sliderWrapper");
        const menuItems = document.querySelectorAll(".menuItem");


        menuItems.forEach((item, index) => {
            item.addEventListener ("click", () => {
                wrapperPerfume.style.transform=`translateX(${-100 * index}vw)`;
                setLabelColor(index);
            });
        })

        // for starter color menuItem in Homepage
        const starterMenuItems = document.getElementById(`starterMenuItem`);
        starterMenuItems.classList.toggle("menuItemSyleChanged");

        // change font func of text when click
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
    break;
    case "PageOfSpecificMenu":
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
    break;
}
