import { strict as a } from "node:assert";
import { calcular } from "./calculadora.ts";
a.equal(calcular("soma", 2, 3), 5);
a.equal(calcular("pot", 2, 3), 8);
a.equal(calcular("raiz", 9), 3);
a.throws(() => calcular("div", 1, 0));
a.throws(() => calcular("raiz", -1));
a.throws(() => calcular("soma", 1));
console.log("OK");
