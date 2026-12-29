import { readFileSync } from "node:fs";
const bytes = readFileSync("target/wasm32-unknown-unknown/release/gm_core.wasm");
const { instance } = await WebAssembly.instantiate(bytes, {});
const x = instance.exports;
const need = x.gm_mem_needed();
while (x.memory.buffer.byteLength < need) x.memory.grow(1);
const mem = () => new Uint8Array(x.memory.buffer);
const enc = new TextEncoder(), dec = new TextDecoder();
function run(id, text) {
  const b = enc.encode(text);
  mem().set(b, x.gm_in_ptr());
  const n = x.gm_run(id, b.length);
  if (!n) return "ERR";
  const v = mem().subarray(x.gm_out_ptr(), x.gm_out_ptr() + n);
  const len = v[1] | (v[2] << 8) | (v[3] << 16) | (v[4] << 24);
  return dec.decode(v.subarray(5, 5 + len));
}
const T = {
  upper: 2, lower: 3, title: 4, sentence: 5, reverseLines: 6, sortLines: 7, dedupe: 8, trim: 9,
  collapse: 10, removeEmpty: 11, slug: 16, snake: 17, kebab: 18, camel: 19, pascal: 20, constant: 21, dot: 22,
  b64enc: 23, b64dec: 24, hexenc: 25, hexdec: 26, rot13: 27, morse: 28, lorem: 30, stripHtml: 32,
  htmlEsc: 33, htmlUnesc: 34, jsonMin: 35, jsonPretty: 36, jsonSort: 37, csvJson: 39, csvTsv: 41,
  findReplace: 43, urlEnc: 45, urlDec: 46, mask: 61, unicodeEsc: 63, binEnc: 65, octEnc: 67,
  password: 59, uuid: 60, diff: 62,
};
const cases = [
  ["upper", "hello miii", "HELLO MIII"],
  ["lower", "HELLO Miii", "hello miii"],
  ["title", "the quick brown fox", "The Quick Brown Fox"],
  ["sentence", "hello there. how are you", "Hello there. How are you"],
  ["reverseLines", "a\nb\nc", "c\nb\na"],
  ["sortLines", "pear\napple\nmango", "apple\nmango\npear"],
  ["dedupe", "a\nb\na\nc\nb", "a\nb\nc"],
  ["removeEmpty", "a\n\nb\n\n\nc", "a\nb\nc"],
  ["trim", "  a  \n b\t\nc", "a\nb\nc"],
  ["collapse", "a    b\t\tc", "a b c"],
  ["slug", "Hello World! 2024", "hello-world-2024"],
  ["snake", "hello World id", "hello_world_id"],
  ["kebab", "Hello World id", "hello-world-id"],
  ["camel", "hello world id", "helloWorldId"],
  ["pascal", "hello world", "HelloWorld"],
  ["constant", "hello world", "HELLO_WORLD"],
  ["dot", "hello world", "hello.world"],
  ["b64enc", "hello", "aGVsbG8="],
  ["b64dec", "aGVsbG8=", "hello"],
  ["hexenc", "Hi", "4869"],
  ["hexdec", "4869", "Hi"],
  ["rot13", "Hello", "Uryyb"],
  ["morse", "SOS", "... --- ..."],
  ["stripHtml", "<p>Hi <b>there</b></p>", "Hi there"],
  ["htmlEsc", "a<b>&\"", "a&lt;b&gt;&amp;&quot;"],
  ["htmlUnesc", "a&lt;b&gt;", "a<b>"],
  ["jsonMin", '{ "a" : 1 , "b" : [ 2, 3 ] }', '{"a":1,"b":[2,3]}'],
  ["jsonSort", '{"b":2,"a":1}', '{"a":1,"b":2}'],
  ["csvJson", "name,age\nAnn,30\nBo,4", '[{"name":"Ann","age":30},{"name":"Bo","age":4}]'],
  ["csvTsv", "a,b\n1,2", "a\tb\n1\t2"],
  ["findReplace", "cat\nCAT\nthe cat sat", "the CAT sat"],
  ["urlEnc", "a b&c", "a%20b%26c"],
  ["urlDec", "a%20b%26c", "a b&c"],
  ["mask", "call 555-1234", "**** ***-****"],
  ["unicodeEsc", "Aé", "A\\u00e9"],
  ["binEnc", "AB", "01000001 01000010 "],
  ["octEnc", "AB", "101 102 "],
  ["diff", "a\nb\n---\na\nc", "  a\n- b\n+ c\n"],
];
let pass = 0, fail = 0;
for (const [name, input, want] of cases) {
  const got = run(T[name], input);
  const ok = got === want;
  if (ok) pass++; else { fail++; console.log(`FAIL ${name}\n  in : ${JSON.stringify(input)}\n  got: ${JSON.stringify(got)}\n  want:${JSON.stringify(want)}`); }
}
console.log(`\ntools: ${pass} pass, ${fail} fail`);

// ---- phase 2: numbers, stats, hashes, counts
const T2 = { wordCount: 13, charCount: 14, lineCount: 15, average: 51, gcdLcm: 52, prime: 53, factorial: 54, stats: 55, median: 56, hashFnv: 57, hashSum: 58, numberBase: 47, roman: 48, words: 49, percent: 50, jsonValid: 38 };
const cases2 = [
  ["average", "10 20 30", "20"],
  ["median", "5 1 3", "3"],
  ["gcdLcm", "12 18", "gcd 6 | lcm 36"],
  ["factorial", "5", "120"],
  ["numberBase", "255 16", "ff"],
  ["roman", "1987", "MCMLXXXVII"],
  ["words", "1234", "one thousand two hundred thirty-four"],
  ["percent", "20 250", "50 (20% of 250)"],
  ["hashSum", "ABC", "0x00000000000000c6"],
  ["jsonValid", '{"a":1}', "valid JSON"],
  ["jsonValid", '{"a":1', "not valid JSON"],
];
let p2 = 0, f2 = 0;
for (const [name, input, want] of cases2) {
  const got = run(T2[name], input);
  if (got === want) p2++;
  else { f2++; console.log("FAIL2 " + name + " got:" + JSON.stringify(got) + " want:" + JSON.stringify(want)); }
}
console.log("phase 2: " + p2 + " pass, " + f2 + " fail");
console.log("stats:", run(T2.stats, "2 4 4 4 5 5 7 9"));
console.log("counts:", run(T2.wordCount, "one two three"));
console.log("uuid:", run(T.uuid, ""), "| password10:", run(T.password, "10"));
console.log("lorem(1) starts:", run(T.lorem, "1").slice(0, 60) + "…");
