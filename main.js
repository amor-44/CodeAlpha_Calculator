let screen = document.getElementById('screen')
let expr = document.getElementById('expr')
let currentVal = '0'
let justCalc = false

function updateScreen() {
    screen.textContent = currentVal
}

function addChar(val) {
    if (justCalc) {
        if (['+', '-', '*', '/'].includes(val)) {
            justCalc = false
        } else {
            currentVal = '0'
            expr.textContent = ''
            justCalc = false
        }
    }
    if (currentVal === '0' && val !== '.') {
        currentVal = val
    } else {
        currentVal += val
    }
    updateScreen()
}

function clearAll() {
    currentVal = '0'
    expr.textContent = ''
    justCalc = false
    updateScreen()
}

function removeLast() {
    if (justCalc) return
    if (currentVal.length <= 1) {
        currentVal = '0'
    } else {
        currentVal = currentVal.slice(0, -1)
    }
    updateScreen()
}

function getResult() {
    try {
        let expression = currentVal
        expr.textContent = expression + ' ='
        let result = eval(expression)
        if (!isFinite(result)) {
            currentVal = 'Error'
        } else {
            currentVal = parseFloat(result.toFixed(10)).toString()
        }
        justCalc = true
        updateScreen()
    } catch(e) {
        currentVal = 'Error'
        updateScreen()
        setTimeout(() => clearAll(), 1500)
    }
}

document.addEventListener('keydown', function(e) {
    if ((e.key >= 0 && e.key <= 9) || e.key === '.') addChar(e.key)
    if (['+', '-', '*', '/'].includes(e.key)) addChar(e.key)
    if (e.key == 'Enter') getResult()
    if (e.key == 'Backspace') removeLast()
    if (e.key == 'Escape') clearAll()
})