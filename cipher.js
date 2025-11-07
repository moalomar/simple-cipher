let encryptionMap = {

    //  1  2  3  4  5  6  7  8  9  0  -  -  -
    //  q  w  e  r  t  y  u  i  o  p  a  s  d
    //  f  g  h  j  k  l  z  x  c  v  b  n  m
    //  M  N  B  V  C  X  Z  L  K  J  H  G  F
    //  D  S  A  P  O  I  U  Y  T  R  E  W  Q

    '1': ['q', 'f', 'M', 'D'],
    '2': ['w', 'g', 'N', 'S'],
    '3': ['e', 'h', 'B', 'A'],
    '4': ['r', 'j', 'V', 'P'],
    '5': ['t', 'k', 'C', 'O'],
    '6': ['y', 'l', 'X', 'I'],
    '7': ['u', 'z', 'Z', 'U'],
    '8': ['i', 'x', 'L', 'Y'],
    '9': ['o', 'c', 'K', 'T'],
    '0': ['p', 'v', 'J', 'R'],

    'separator': ['a', 'b', 'H', 'E', 's', 'n', 'G', 'W', 'd', 'm', 'F', 'Q']

}

let decryptionMap = {}
for (let key in encryptionMap)
    for (let value of encryptionMap[key])
        decryptionMap[value] = key

let encryptionMapClone = structuredClone(encryptionMap)

function randomValueOf(key) {

    let values = encryptionMapClone[key]
    let randomIndex = Math.floor(Math.random() * values.length)
    let randomValue = values.splice(randomIndex, 1)[0]

    if (values.length == 0)
        encryptionMapClone[key] = encryptionMap[key].slice()

    return randomValue

}

function encrypt(string) {

    let encryptedString = []

    for (let i = 0; i < string.length; i++) {

        let charCode = string[i].charCodeAt(0).toString()

        for (let digit of charCode)
            encryptedString.push(randomValueOf(digit))

        if (i < string.length - 1)
            encryptedString.push(randomValueOf('separator'))

    }

    return encryptedString.join('')

}

function decrypt(string) {

    let decryptedString = []
    let charCode = []

    for (let i = 0; i < string.length; i++) {

        let decrypted = decryptionMap[string[i]]

        if (decrypted != 'separator')
            charCode.push(decrypted)

        if (decrypted == 'separator' || i == string.length - 1) {
            charCode = Number(charCode.join(''))
            decryptedString.push(String.fromCharCode(charCode))
            charCode = []
        }

    }

    return decryptedString.join('')

}

// take a look at simpler.js
// https://github.com/moalomar/simple-cipher/blob/main/simpler.js