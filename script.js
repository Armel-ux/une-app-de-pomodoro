const Cbtn = document.querySelector('.btn1')
const Pbtn = document.querySelector('.btn2')
const Rbtn = document.querySelector('.btn3')
const cycles = document.getElementById("cycles")
const travail_p = document.querySelector(".affichage-travail")
const pause_p = document.querySelector(".affichage-repos")

let temps_initialT =1800
let temps_initialP =300
let nombre_cycles = 0
let pause = false       

let check_interval = false

travail_p.innerHTML = `${Math.trunc(temps_initialT/60)} : ${(temps_initialT%60 < 10)? `0${temps_initialT%60}`
: temps_initialT%60 }  `

pause_p.innerHTML = `${Math.trunc(temps_initialP/60)} : ${(temps_initialP%60 <10) ? `0${temps_initialP%60}` 
: temps_initialP%60}`

cycles.innerHTML = `Nombres de cycles est ${nombre_cycles}`

Cbtn.addEventListener("click",()=>{

    if (check_interval === false){
        check_interval=true
    

        temps_initialT--  
        travail_p.innerHTML = `${Math.trunc(temps_initialT/60)} : ${(temps_initialT%60 < 10)? `0${temps_initialT%60}`
        : temps_initialT%60 }`

    let timer = setInterval(()=>{
        if (temps_initialT >0 && pause === false ){
                temps_initialT--  
                travail_p.innerHTML = `${Math.trunc(temps_initialT/60)} : ${(temps_initialT%60 < 10)? `0${temps_initialT%60}`
                : temps_initialT%60 } `
        }
        else if (temps_initialT==0 & temps_initialP>0){
            temps_initialP--
            pause_p.innerHTML = `${Math.trunc(temps_initialP/60)} : ${(temps_initialP%60 <10) ? `0${temps_initialP%60}` 
            : temps_initialP%60}`
        }
        else if(temps_initialP==0 && temps_initialT == 0 && pause === false){
            temps_initialP = 300
            temps_initialT=1800 

            nombre_cycles +=1

            cycles.innerHTML = ` le Nombre de cycles est ${nombre_cycles}`

            travail_p.innerHTML = `${Math.trunc(temps_initialT/60)} : ${(temps_initialT%60 < 10)? `0${temps_initialT%60}`
            : temps_initialT%60 } `

            pause_p.innerHTML = `${Math.trunc(temps_initialP/60)} : ${(temps_initialP%60 <10) ? `0${temps_initialP%60}` 
            : temps_initialP%60}`
        }
    },1000)

    Rbtn.addEventListener("click",  ()=>{
        clearInterval(timer)
        temps_initialP =300
        temps_initialT= 1800
        check_interval = false
        travail_p.innerHTML = `${Math.trunc(temps_initialT/60)} : ${(temps_initialT%60 < 10)? 
            `0${temps_initialT%60}`: temps_initialT%60 } `

            pause_p.innerHTML = `${Math.trunc(temps_initialP/60)} : ${(temps_initialP%60 <10) ?
                 `0${temps_initialP%60}` : temps_initialP%60}`
        })
   }
    else{
        return
    }                               
})

Pbtn.addEventListener("click",()=>{
  
    if (pause === false){
        Pbtn.innerHTML ='Play'
    }
    else{
        Pbtn.innerHTML = 'Pause'
    }
    pause =!pause
})

