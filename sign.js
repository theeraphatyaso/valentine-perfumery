// in Password-Sign box
const togglePassword = document.querySelector('#togglePassword');
const password = document.querySelector('#passwordI');

togglePassword.addEventListener('click', function () {
    this.classList.toggle("fa-eye-slash");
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
