//Testando o arquivo script
console.log("Hello World");

//Pegando o valor do input
const amount = document.querySelector("#amount");

//Pegando o campo de seleção das moedas
const currency = document.getElementById("currency");

//Pegando o formulário
const form = document.querySelector("form");

//Pegando a apresentação da conversão e resultado
const footer = document.querySelector("main footer");
const description = document.querySelector("#description");
const result = document.querySelector("#result");

//Valor das moedas
const USD = 4.87;
const EUR = 5.32;
const GBP = 6.08;

//Manipulando o input para receber apenas números
amount.oninput = () => {
  //Tirando as letras do campo
  const hasCaracteRegex = /\D+/g;
  amount.value = amount.value.replace(hasCaracteRegex, "");
};

//Fazer isso ao enviar o formulário
form.onsubmit = (event) => {
  event.preventDefault();

  switch (currency.value) {
    case "USD":
      convert(amount.value, USD, "US$");
      break;
    case "EUR":
      convert(amount.value, EUR, "€");
      break;
    case "GBP":
      convert(amount.value, GBP, "£");
      break;
    default:
      alert("Por favor, selecione uma opção válida");
      break;
  }
};

//Função para converter a moeda
function convert(amount, price, symbol) {
  try {
    //Exibindo a cotação da moeda selecionada
    description.textContent = `${symbol}1 = ${formatCurrencyBRL(price)}`;

    //Calculo do resultado total
    let total = amount * price;

    //Exibindo o resultado total
    result.textContent = formatCurrencyBRL(total);

    //Aplicando a classe que exibe o resultado
    footer.classList.add("show-result");
  } catch (error) {
    console.log(error);
    //Removendo a classe que exibe o resultado
    footer.classList.remove("show-result");
    alert("Não foi possível converter, tente novamente mais tarde.");
  }
}

//Função que formata a moeda em real brasileiro
function formatCurrencyBRL(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
