document.documentElement.style.setProperty(
    '--safe-viewport-width',
    Math.min(window.innerWidth, document.documentElement.clientWidth) + 'px'
)

document.documentElement.style.setProperty(
    '--safe-viewport-height',
    Math.min(window.innerHeight, document.documentElement.clientHeight) + 'px'
)

// defer will cause a flash of unstyled content

let select, textarea, p, a

document.addEventListener('DOMContentLoaded', () => {

    select = document.querySelector('select')
    select.addEventListener('change', main)

    textarea = document.querySelector('textarea')
    textarea.addEventListener('input', main)

    p = document.querySelector('p')
    a = document.querySelector('a')

})

function main() {

    if (select.value == 'encrypt')
        p.textContent = encrypt(textarea.value)

    else if (select.value == 'decrypt')
        p.textContent = decrypt(textarea.value)

    // encrypt() and decrypt() are defined in cipher.js

    if (textarea.value.length == 0)
        p.replaceChildren(a)

}