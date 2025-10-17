/**
 * @jest-environment jsdom
 */

import { withMaestro, withAmericanExpress } from "./validSistem";
import { luhnCheck } from "./luhnCheck";
import { invalidCountNumber } from "./invalidCountNumber";

describe("Пример теста", () => {
  beforeAll(() => {
    document.body.innerHTML = `
    <div class="container">
      <div class="card-image">
          <img src="img/maestro.svg" alt="maestro" class="img maestro">
          <img src="img/viza-electron.svg" alt="viza-electron" class="img viza-electron">
          <img src="img/american-express.svg" alt="american-express" class="img american-express">
      </div> 
      <div class="validation">
          <input type="text" class="input">
          <button class="btn">Проверить</button>
      </div>  
        <div class="result"></div>
    </div>
    `
  })
  test('принадлежность карты к платёжной системе Maestro - правильный ввод', () => {
    const container = document.querySelector('.container');
    const input = container.querySelector('.input'); 
    input.value = '6759965970412924';
    const result = withMaestro(input.value)
    expect(result).toBe(true) 
  });

  test('принадлежность карты к платёжной системе AmericanExpress - некорректный ввод', () => {
    const container = document.querySelector('.container');
    const input = container.querySelector('.input'); 
    input.value = '6759965970412924';
    const result = withAmericanExpress(input.value)
    expect(result).toBe(false) 
  });

  test( 'валидация корректного ввода номера карты Viza Electron',()=>{
    const container = document.querySelector('.container');
    const input = container.querySelector('.input'); 
    input.value = '4026983319327770';

    const result = luhnCheck(input.value)
    expect(result).toBe(true)

  })

  test('содержимое div.result при некорректном колличестве цифр в номере карты',()=>{
    const container = document.querySelector('.container');
    const resultEl = container.querySelector('.result');
    const text = 'Введено неверное количество цифр номера карты' 
    invalidCountNumber();    
    expect(resultEl.textContent).toBe(text)
  })


});

