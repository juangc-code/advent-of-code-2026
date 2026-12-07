import { readFile } from 'node:fs/promises';
import { resolve } from 'path'


const map: Map<string, number> = new Map();


async function read() {
    let filePath = resolve(__dirname, 'input.txt');
    const contents = await readFile(filePath, { encoding: 'utf8' });
    return contents;
}

function index(param: string) {
    const value = map.get(param);
    if (value !== undefined) {
        map.set(param, value + 1);
        return;
    }
    map.set(param, 0);
}


function sortMap() {
    const sortedArray = Array.from(map).sort((a, b) => a[1] - b[1]);
    return new Map(sortedArray);
}

function getTopThree(map: Map<string, number>) {
    return map.keys().toArray().slice(0, 3).map(s => Number.parseInt(s))
}

function getLastThree(map: Map<string, number>) {
    return map.keys().toArray().slice(-3).map(s => Number.parseInt(s))
}



async function main() {
    const fileContent = await read();
    const elements = fileContent.split('\n');

    elements.forEach(element => {
        index(element);
    });

    const sortedMap = sortMap();
    const topThree = getTopThree(sortedMap);
    const lastThree = getLastThree(sortedMap);

    console.log("Top 3: " + topThree);
    console.log("Last three: " + lastThree);

    const topThreeMultiplied = topThree.reduce((previous, current) => previous * current);
    const lastThreeMultiplied = lastThree.reduce((previous, current) => previous * current);

    console.log("Result: " + topThreeMultiplied);
    console.log("Result: " + lastThreeMultiplied);
    
    
    

    
}

main();
