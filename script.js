let input = document.querySelector('input')

let btnStart = document.querySelector('.start')

let btnPause = document.querySelector('.pause')

let btnReset = document.querySelector('.reset')

let timer = document.querySelector('h2')


let seconds = 0

let interval



btnStart.addEventListener('click', () => {

    if(interval){

        return

    }

    if(seconds == 0){

        seconds = Number(input.value)

    }

    timer.innerHTML = seconds

    interval = setInterval(() => {

        seconds--

        timer.innerHTML = seconds

        if(seconds <= 0){

            clearInterval(interval)

            interval = null

            alert('Tempo Scaduto')

        }

    },1000)

})



btnPause.addEventListener('click', () => {

    clearInterval(interval)

    interval = null

})



btnReset.addEventListener('click', () => {

    clearInterval(interval)

    interval = null

    seconds = 0

    input.value = ''

    timer.innerHTML = 0

})