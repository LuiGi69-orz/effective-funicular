import test from 'node:test';
import assert from 'node:assert';
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const cli = path.resolve(
    __dirname,
    '../counter.mjs'
);

test('counts words correctly', () => {

    writeFileSync(
        'sample.txt',
        'Apple apple banana'
    );

    const output = execSync(
        `node "${cli}" sample.txt apple banana`,
        { encoding: 'utf8' }
    );

    assert.match(output, /apple/i);
    assert.match(output, /2/);

    assert.match(output, /banana/i);
    assert.match(output, /1/);
});

test('handles empty file', () => {

    writeFileSync('empty.txt', '');

    const output = execSync(
        'node counter.mjs empty.txt',
        { encoding: 'utf8' }
    );

    assert.match(output, /Empty File/i);
});

test('handles missing file', () => {

    let error = '';

    try {

        execSync(
            'node counter.mjs ghost.txt',
            { encoding: 'utf8' }
        );

    } catch (err) {

        error = err.stderr.toString();
    }

    assert.ok(error.length > 0);
});

test('is case insensitive', () => {

    writeFileSync(
        'case.txt',
        'Apple APPLE apple'
    );

    const output = execSync(
        'node counter.mjs case.txt apple',
        { encoding: 'utf8' }
    );

    assert.match(output, /3/);
});
