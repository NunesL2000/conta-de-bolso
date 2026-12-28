import { appendFileSync, closeSync, fstatSync, openSync, readSync } from "node:fs";
const bin = ["soma", "sub", "mult", "div", "pot"];
export function calcular(op: string, a: number, b?: number): number {
  if (!Number.isFinite(a) || (b !== undefined && !Number.isFinite(b)))
    throw Error("Número inválido");
  if (bin.includes(op) && b === undefined) throw Error("Informe dois números");
  let r: number;
  switch (op) {
    case "soma":
      r = a + b!;
      break;
    case "sub":
      r = a - b!;
      break;
    case "mult":
      r = a * b!;
      break;
    case "div":
      if (b === 0) throw Error("Divisão por zero");
      r = a / b!;
      break;
    case "pot":
      r = a ** b!;
      break;
    case "raiz":
      r = Math.sqrt(a);
      break;
    case "seno":
      r = Math.sin(a);
      break;
    case "cosseno":
      r = Math.cos(a);
      break;
    case "log":
      r = Math.log10(a);
      break;
    default:
      throw Error("Operação desconhecida");
  }
  if (!Number.isFinite(r)) throw Error("Resultado fora do domínio");
  return r;
}
function numero(texto: string): number {
  const valor = Number(texto);
  if (valor === 0 && /[1-9]/.test(texto.split(/[eE]/, 1)[0])) {
    throw Error("Número fora da faixa de entrada");
  }
  return valor;
}

if (import.meta.main) {
  try {
    const [op, ...argumentos] = process.argv.slice(2);
    if (
      !op ||
      argumentos.length !== (bin.includes(op) ? 2 : 1) ||
      argumentos.some((valor) => valor.trim() === "")
    )
      throw Error("Informe a operação e a quantidade exata de números");
    const valores = argumentos.map(numero);
    const r = calcular(op, valores[0], valores[1]);
    const arquivo = openSync("historico.txt", "a+");
    try {
      const tamanho = fstatSync(arquivo).size;
      const ultimo = Buffer.alloc(1);
      const semNovaLinha = tamanho > 0 && readSync(arquivo, ultimo, 0, 1, tamanho - 1) === 1 && ultimo[0] !== 10;
      const linha = `${new Date().toISOString()} ${op} ${valores.join(" ")} = ${r}\n`;
      appendFileSync(arquivo, semNovaLinha ? "\n" + linha : linha);
    } finally {
      closeSync(arquivo);
    }
    console.log(r);
  } catch (e) {
    console.error((e as Error).message);
    process.exitCode = 1;
  }
}
