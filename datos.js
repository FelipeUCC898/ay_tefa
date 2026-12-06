// Copia local de las marcas del SRT en milisegundos. Funciona también sin servidor.
const frases = [
  [7500,10500,"Ay Tefa, qué difícil me lo pusiste"],
  [12500,16800,"Si te soy sincero, me gustas"],
  [16800,21400,"No sé si son tus ojos o tu manera de pensar"],
  [21500,25300,"Pero quiero alguien que me tome en serio"],
  [25300,29800,"Que mi tiempo no es juego y no me haga ilusionar"],
  [29800,34100,"Con cosas que ya no van a pasar"],
  [34200,38500,"Nena, te he dado varias oportunidad"],
  [38500,42500,"Y tú quieres que te vuelva a perdonar"],
  [42500,44400,"(Perdonar)"],
  [44500,47000,"Te esperé hasta las diez, nena, no llegaste"],
  [47000,49500,"Escribiéndote al cel, nena, qué desgaste"],
  [49500,53000,"Pensé que estás dormida o en casa de tu mamá"],
  [53000,56000,"Pero en tus instantáneas sales con otro man"],
  [56000,57800,"Ay Tefa"],
  [58000,61000,"¿Qué quieres? No lo sé"],
  [61000,64500,"Te veo con otro man"],
  [64500,67500,"Esto a ti te da igual"],
  [67500,70400,"Así no va a funcionar"],
  [70500,73000,"Otra mañana que me levanto triste"],
  [73000,76000,"Sabiendo que tú no me quieres, nena, para ti esto es un chiste"],
  [76000,78500,"Si no me contestas no sé qué decirte"],
  [78500,81500,"Si ya tienes a varios, ¿por qué aún me insistes?"],
  [81500,84800,"Tantas ganas que tenías de verme, pero ni siquiera viniste"],
  [84800,86400,"Ay Tefa"],
  [86500,90500,"Si te soy sincero, me gustas"],
  [90500,95000,"No sé si son tus ojos o tu manera de pensar"],
  [95000,99000,"Pero quiero alguien que me tome en serio"],
  [99000,103500,"Que mi tiempo no es juego y no me haga ilusionar"],
  [103500,107800,"Con cosas que ya no van a pasar"],
  [107800,112200,"Nena, te he dado varias oportunidad"],
  [112200,116500,"Y tú quieres que te vuelva a perdonar"],
  [116500,118500,"(Perdonar)"]
];
// Amplitudes medidas en el WAV para dibujar la barra de búsqueda.
const amplitudes = [7,3,8,4,3,9,9,6,9,2,3,9,8,21,20,20,21,21,18,19,22,20,20,18,17,19,27,23,20,29,23,17,26,25,20,20,25,15,11,12,26,21,12,20,22,21,21,25,23,15,9,16,18,13,16,16,15,16,27,12,14,33,15,20,21,13,22,21,14,21,21,16,22,21,21,20,20,21,21,19,19,27,22,20,22,30,19,28,22,20,28,20,18,29,25,19,19,31,27,19,13,27,21,12,19,20,15,20,24,24];
const duracionOriginal = 123.6785625;
