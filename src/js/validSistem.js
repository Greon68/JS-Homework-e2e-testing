

// Функция проверки принадлежности карты к платёжной системе Maestro:
// Маэстро	5018, 5020, 5038, 5893, 6304, 6759, 6761, 6762, 6763
export const withMaestro = (value)=>{
    return value.startsWith(5018) || 
            value.startsWith(5020) ||
            value.startsWith(5038) ||
            value.startsWith(5893) ||            
            value.startsWith(6304) ||
            value.startsWith(6759) ||
            value.startsWith(6761) ||
            value.startsWith(6762) ||
            value.startsWith(6763) 
}

// Функция проверки принадлежности карты к платёжной системе VizaElectron:
// Электронная виза	 4026, 417500, 4508, 4844, 4913, 4917
export const withVizaElectron = (value)=>{
    return value.startsWith(4026) || 
            value.startsWith(417500) ||
            value.startsWith(4508) ||
            value.startsWith(4844) ||            
            value.startsWith(4913) ||
            value.startsWith(4917) 
          
}


// Функция проверки принадлежности карты к платёжной системе AmericanExpress:
// Американский Экспресс	34, 37
export const withAmericanExpress = (value)=>{
    return value.startsWith(34) || 
            value.startsWith(37) 
        
}

