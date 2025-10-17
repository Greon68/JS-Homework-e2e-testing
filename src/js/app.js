import { withMaestro, withVizaElectron, withAmericanExpress} from "./validSistem";
import { luhnCheck } from "./luhnCheck";
import { invalidCountNumber } from "./invalidCountNumber";

const container = document.querySelector('.container');
const input = container.querySelector('.input');
const btn = container.querySelector('.btn');
const imgList = container.querySelectorAll('.img');
const maestro = container.querySelector('.maestro');
const vizaElectron = container.querySelector('.viza-electron');
const americanExpress = container.querySelector('.american-express');
const result = container.querySelector('.result');

// console.log('Алгоритм Луна "4485275742308327"-',luhnCheck("4485275742308327") );
// console.log('Алгоритм Луна 6011329933655299-',luhnCheck(6011329933655299) );
// console.log('Алгоритм Луна "123456789" -',luhnCheck("123456789") );
// console.log('Алгоритм Луна на Maestro "6759965970412924" -',luhnCheck("6759965970412924") );
// console.log('Алгоритм Луна на VizaElectron "4175000609405585"-',luhnCheck("4175000609405585") );
// console.log('Алгоритм Луна на AmericanExpress "370869186603437"-',luhnCheck("370869186603437") );


// для input подсвечиваем иконки платёжных систем
input.addEventListener('input',()=>{
    const val = input.value;
    // console.log('val-',val)
    if(withMaestro(val)){
        maestro.classList.add('active')
    } else if (withVizaElectron(val)){
        vizaElectron.classList.add('active')
    } else if (withAmericanExpress(val)){
        americanExpress.classList.add('active')
    } else {
        console.log('Платёжная система не определена')
    }
    
})


btn.addEventListener('click',()=>{
    const val = input.value;
   if (val.length<13 || val.length>19){
        input.classList.add('invalid');
        invalidCountNumber()
    return
   } else {
        if(luhnCheck(val)){
            input.classList.add('valid')
        } else {
            input.classList.add('invalid')
        }
    }
})

