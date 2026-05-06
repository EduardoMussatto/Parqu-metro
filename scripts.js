class Parquimetro {
  constructor(valor) {
    this.valor = valor;
  }

  calcularTempo() {
    if (this.valor < 1.0) {
      return { erro: "Valor insuficiente" };
    }

    let tempo = 0;
    let valorBase = 0;

    if (this.valor >= 3.0) {
      tempo = 120;
      valorBase = 3.0;
    } else if (this.valor >= 1.75) {
      tempo = 60;
      valorBase = 1.75;
    } else if (this.valor >= 1.0) {
      tempo = 30;
      valorBase = 1.0;
    }

    const troco = (this.valor - valorBase).toFixed(2);

    return {
      tempo,
      troco
    };
  }
}

function calcular() {
  const valorInput = document.getElementById("valor").value;
  const valor = parseFloat(valorInput);

  const parquimetro = new Parquimetro(valor);
  const resultado = parquimetro.calcularTempo();

  const divResultado = document.getElementById("resultado");

  if (resultado.erro) {
    divResultado.innerHTML = `<p style="color:red;">${resultado.erro}</p>`;
  } else {
    divResultado.innerHTML = `
      <p>Tempo: ${resultado.tempo} minutos</p>
      <p>Troco: R$ ${resultado.troco}</p>
    `;
  }
}