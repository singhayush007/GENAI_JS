import { get_encoding } from "tiktoken";
const encoderForGpt2 = get_encoding("gpt2");

const encoded = encoderForGpt2.encode("Hello i am Ayush");
console.log(encoded);

const deco = encoderForGpt2.decode(encoded);
console.log(new TextDecoder().decode(deco));
