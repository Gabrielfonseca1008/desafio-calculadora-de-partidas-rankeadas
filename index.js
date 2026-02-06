const classes = ["Ferro", "Bronze", "Prata", "Ouro", "Diamante", "Lendário", "Imortal"];
const niveisXp = [10, 20, 50, 80, 90, 100]

function getRanking(victories, defeats){
   const score = victories - defeats

   for(let i = 0; i < niveisXp.length; i++){
        if(score < niveisXp[i]){
            return (`O Herói tem de saldo de ${score} e está no nível de ${classes[i]}!`)
        }
    }
    return (`O Herói tem de saldo de ${score} e está no nível de ${classes[classes.length - 1]}!`)
}

console.log(getRanking(20, 5))