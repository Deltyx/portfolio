export function stringToArray(string) {
    let word = [];
    [...string].forEach(c => {
        word.push(c);
    })
    return word;
}