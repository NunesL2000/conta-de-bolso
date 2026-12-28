# Calculadora

Versão inicial em desenvolvimento.

Calculadora com operações básicas, científicas e histórico local.

## Uso

Requisitos: Node.js 24 ou superior. Execute nesta pasta:

```sh
node calculadora.ts soma 2 3
```

Use `soma`, `sub`, `mult`, `div` e `pot` com dois números. Para uma operação com um número, escolha `raiz`, `seno`, `cosseno` ou `log`. Por exemplo, `node calculadora.ts raiz 81` imprime 9.

## Testes

```sh
node teste.ts
```

## Limites

Ângulos em radianos; log é base 10. O histórico é acrescentado a historico.txt no diretório atual. Precisão de ponto flutuante.

## Evidência de teste

A suíte e os ensaios de terminal no Windows com Node.js 24.19.0 verificaram aridade, raiz, potência, notação, dados recusados e histórico indisponível.

## Pendências e privacidade

O programa exige a quantidade exata de operandos, aceita as formas numéricas de Number do JavaScript e recusa entrada não nula que vira zero. Resultados usam ponto flutuante e podem arredondar. Ângulos em radianos e log na base 10. O histórico recebe os operandos em forma numérica e fica em `historico.txt` na pasta atual. A saída de sucesso vem depois do registro. Uso simultâneo, falha parcial de escrita e outras plataformas seguem sem ensaio.

## Contribuição e licença

Compartilhe comandos fictícios. Revise o histórico antes de anexá-lo. Consulte a [licença MIT](LICENSE).
