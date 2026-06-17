# WADOKAUNTA
    A tiny CLI word counter for text files built with Node.js.
    Counts words in a file and optionally searches for specific words.

## Installation

### Run directly with npx
    1. npx wadokaunta file.txt
    2. wadokaunta file.txt {if installed globally}

### Install globally or into the Project Folder
    1. npm install -g wadokaunta
    2. npm install wadokaunta{locally to the project}


## Usage

### Features
    1. Case insensitive
    2. Ignores punctuation
    3. Alphabetically sorted output
    4. Handles empty files
    5. Handles missing files
    6. Works with CommonJS and ES Modules

### Count all words in a given file
    wadokaunta sample.txt

    Example output:

    {
        apple: 2,
        banana: 1,
        orange: 4
    }

# Example

## Input file:
    Apple apple banana orange orange.

## Command:
    wadokaunta sample.txt apple orange mango

## Output:
    Found : 2
    { apple: 2, orange: 2 }

    Not Found : 1
    [ 'mango' ]
    Development

## Run tests:
    node --test

## License
    MIT
