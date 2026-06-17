#!/usr/bin/env node
const {readFile} = require('node:fs/promises'); 
async function main(){
    try { 
        if(process.argv.length < 3) process.exit(); 
        
        let Path = process.argv[2]; 
        const Contents = await readFile(Path, { encoding: 'utf8' }); 
        const Array = Contents.match(/\b\w+\b/g) || []; 
        let WordCount = {}; 
        Array.forEach((ele) => { 
            const Key = ele.toLowerCase(); 
            if(WordCount[Key] !== undefined) WordCount[Key] += 1; 
            else WordCount[Key] = 1; 
        }); 
        if(Object.keys(WordCount).length === 0) { 
            console.log("Empty File !"); 
            process.exit(); 
        } 
        let Found = {}; 
        const NotFound = []; 
        // const FolderPath = import.meta.dirname.match(/\b\w+\b/g) || []; 
        // const FolderName = FolderPath[FolderPath.length-1];  
        process.argv.slice(3).forEach((ele , index) => { 
            const val = ele.toLowerCase(); 
            if(WordCount[val] !== undefined) Found[val] = WordCount[val]; 
            else NotFound.push(val); 
        }); 
        if(Object.keys(Found).length === 0) { 
            WordCount = Object.fromEntries( 
                Object.entries(WordCount).sort((a,b) => { 
                    return a[0].localeCompare(b[0]); 
                })
            );
            console.log(WordCount); 
        }    
        else { 
            Found = Object.fromEntries( 
                Object.entries(Found).sort((a,b) => { 
                    return a[0].localeCompare(b[0]); 
                }) 
                );
            console.log(`Found : ${Object.keys(Found).length}`); 
            console.log(Found); NotFound.sort((a,b) => a.localeCompare(b)); 
            console.log(`Not Found : ${NotFound.length}`); 
            console.log(NotFound); 
        } 
    } 
    catch (err) { 
        console.error(err.message); 
        process.exit(1);
    }
}
main();