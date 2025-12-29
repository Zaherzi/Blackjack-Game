
let cardsa = []
let sum = 0
let blackjak = false
let isAlive = false
let massage = ""
let player = {
    name:'Hassan',
    chips:100
}

let playerEl = document.getElementById('player_el')
playerEl.textContent = player.name + ': $' + player.chips
let massag = document.getElementById("a")
let sm = document.getElementById('b')
let cards = document.getElementById('c')

function randomCard(){

    let random = Math.floor(Math.random()*13)+1

    if (random === 1){
        return 11
    }
    else if (10 < random){
        return 10
    }
    else{
        return random
    }
}

function startgame() {
    isAlive = true
    let firstCard = randomCard()
    let secondCard = randomCard()
    cardsa = [firstCard, secondCard]
    sum = firstCard + secondCard
    rendergame()
}

function rendergame() {

    cards.textContent = "Cards:"

    for (let i = 0; i < cardsa.length; i++) {

        cards.textContent += cardsa[i] + " , "
    }

    sm.textContent = 'Sum:' + sum

    if (sum < 21) {
        massage = 'Do you want to draw a new card?'

    }
    else if (sum === 21) {
        massage = 'Wohoo! you have got a blackjak'
        blackjak = true
    }
    else if (sum > 21) {
        massage = 'Sorry! you are out of the game'
        isAlive = false
    }

    massag.textContent = massage

}

function newcard() {
    if (isAlive ===true && blackjak ===false){
    let card = randomCard()
    sum += card
    cardsa.push(card)
    rendergame()
    }
}