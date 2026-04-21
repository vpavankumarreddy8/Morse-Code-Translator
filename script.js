function clearText() {
    document.getElementById("inputText").value = "";
    document.getElementById("outputText").value = "";
}
const morseCode = {
    'A': ".-", 'B': "-...", 'C': "-.-.", 'D': "-..", 'E': ".",
    'F': "..-.", 'G': "--.", 'H': "....", 'I': "..", 'J': ".---",
    'K': "-.-", 'L': ".-..", 'M': "--", 'N': "-.", 'O': "---",
    'P': ".--.", 'Q': "--.-", 'R': ".-.", 'S': "...", 'T': "-",
    'U': "..-", 'V': "...-", 'W': ".--", 'X': "-..-", 'Y': "-.--",
    'Z': "--..",
     // Numbers and . , ? : ;
    '0': "-----", '1': ".----", '2': "..---",
    '3': "...--", '4': "....-", '5': ".....",
    '6': "-....", '7': "--...", '8': "---..", '9': "----.",

    '.': ".-.-.-", ',': "--..--", '?': "..--..", '!': "-.-.--",

    ' ': "/"
};
                          // Reverse dictionary
const reverseMorse = {};
for (let key in morseCode) {
    reverseMorse[morseCode[key]] = key;
}

                             // Text → Morse
function textToMorse() {
    let input = document.getElementById("inputText").value.toUpperCase();
    let output = "";

    for (let char of input) {
        if (morseCode[char]) {
            output += morseCode[char] + " ";
        } else {
            output += "? ";
        }
    }
    document.getElementById("outputText").value = output.trim();
}
                            // Morse → Text
function morseToText() {
    let input = document.getElementById("inputText").value.trim();
    let words = input.split(" ");
    let output = "";

    for (let code of words) {
        if (code === "/") {
            output += " ";
        } else if (reverseMorse[code]) {
            output += reverseMorse[code];
        } else {
            output += "?";
        }
    }
    document.getElementById("outputText").value = output;
}

