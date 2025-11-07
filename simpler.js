let encryptionMap = {

    '1': 'q',
    '2': 'w',
    '3': 'e',
    '4': 'r',
    '5': 't',
    '6': 'y',
    '7': 'u',
    '8': 'i',
    '9': 'o',
    '0': 'p',

    'separator': 'a'

}

let decryptionMap = {}
for (let [key, value] of Object.entries(encryptionMap))
    decryptionMap[value] = key

function encrypt(string) {

    // 'ABC'

    // ['A', 'B', 'C']
    // ['65', '66', '67']
    // ['yt', 'yy', 'yu']
    // 'ytayyayu'

    string = string.split('')
    string = string.map(char => char.charCodeAt(0).toString())
    string = string.map(charCode => charCode.split('').map(digit => encryptionMap[digit]).join(''))
    string = string.join(encryptionMap['separator'])

    return string

}

function decrypt(string) {

    // 'ytayyayu'

    // ['yt', 'yy', 'yu']
    // ['65', '66', '67']
    // ['A', 'B', 'C']
    // 'ABC'

    string = string.split(encryptionMap['separator'])
    string = string.map(encryptedCharCode => encryptedCharCode.split('').map(letter => decryptionMap[letter]).join(''))
    string = string.map(charCode => String.fromCharCode(Number(charCode)))
    string = string.join('')

    return string

}