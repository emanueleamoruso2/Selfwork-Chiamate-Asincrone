let input=document.querySelector('#secondi');
let btnStart= document.querySelector('#bottone1');
let btnStop= document.querySelector('#bottone2');
let btnRestart= document.querySelector('#bottone3');
let countdown= document.querySelector('#countdownnumber');

// let somma=function(a,b){
//     return a+b
// }

let intervallo = null;
let counter = 0;

btnStart.addEventListener('click', () => {
        if(intervallo){return}
        if (counter === 0) {
            counter = Number(input.value) + 1;
        }
        if (Number(input.value) <= 0) {
            alert('Devi inserire un numero maggiore di 0');
            countdown.innerHTML = 0;
            return;
        }
        btnStart.innerHTML = `Fai partire il countdown`;
        intervallo = setInterval(() => {
            counter--;
            countdown.innerHTML = counter;
            
            if (counter <= 0) {
                clearInterval(intervallo);
                intervallo = null;
                countdown.innerHTML = "Done";
                counter = 0;
            }
        }, 1000);
});

btnStop.addEventListener('click', () => {
    btnStart.innerHTML=`Riprendi il countdwon`
    clearInterval(intervallo);
    intervallo = null;
});


btnRestart.addEventListener('click',()=>{
    clearInterval(intervallo);
    intervallo=null;
    countdown.innerHTML=0;
    input.value='';
    counter=0;
})