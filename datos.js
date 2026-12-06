// Copia local de las marcas del SRT en milisegundos. Funciona también sin servidor.
const frases = [
  [6500,9420,"Ay Tefa, qué difícil me lo pusiste"],
  [13550,17700,"Si te soy sincero, me gustas"],
  [17700,21760,"No sé si son tus ojos o tu manera de pensar"],
  [21760,24480,"Pero quiero alguien que me tome en serio"],
  [24480,28740,"Que mi tiempo no es juego y no me haga ilusionar"],
  [28740,32020,"Con cosas que ya no van a pasar"],
  [32020,35400,"Nena, te he dado varias oportunidad"],
  [35400,38830,"Y tú quieres que te vuelva a perdonar"],
  [38830,40540,"(Perdonar)"],
  [40540,44060,"Te esperé hasta las diez, nena, no llegaste"],
  [44060,47620,"Escribiéndote al cel, nena, qué desgaste"],
  [47620,51060,"Pensé que estás dormida o en casa de tu mamá"],
  [51060,54980,"Pero en tus instantáneas sales con otro man"],
  [54980,56040,"Ay Tefa"],
  [56040,59480,"¿Qué quieres? No lo sé"],
  [59480,62900,"Te veo con otro man"],
  [62900,66320,"Esto a ti te da igual"],
  [66320,68340,"Así no va a funcionar"],
  [68340,70420,"Otra mañana que me levanto triste"],
  [70420,73400,"Sabiendo que tú no me quieres, nena, para ti esto es un chiste"],
  [73400,75430,"Si no me contestas no sé qué decirte"],
  [75430,77840,"Si ya tienes a varios, ¿por qué aún me insistes?"],
  [77840,81280,"Tantas ganas que tenías de verme, pero ni siquiera viniste"],
  [81280,82150,"Ay Tefa"],
  [82150,86300,"Si te soy sincero, me gustas"],
  [86300,90360,"No sé si son tus ojos o tu manera de pensar"],
  [90360,93080,"Pero quiero alguien que me tome en serio"],
  [93080,97340,"Que mi tiempo no es juego y no me haga ilusionar"],
  [97340,100620,"Con cosas que ya no van a pasar"],
  [100620,104000,"Nena, te he dado varias oportunidad"],
  [104000,107430,"Y tú quieres que te vuelva a perdonar"],
  [107430,109260,"(Perdonar)"]
];
// Amplitudes medidas en el WAV para dibujar la barra de búsqueda.
const amplitudes = [7,3,8,4,3,9,9,6,9,2,3,9,8,21,20,20,21,21,18,19,22,20,20,18,17,19,27,23,20,29,23,17,26,25,20,20,25,15,11,12,26,21,12,20,22,21,21,25,23,15,9,16,18,13,16,16,15,16,27,12,14,33,15,20,21,13,22,21,14,21,21,16,22,21,21,20,20,21,21,19,19,27,22,20,22,30,19,28,22,20,28,20,18,29,25,19,19,31,27,19,13,27,21,12,19,20,15,20,24,24];
const duracionOriginal = 123.6785625;
