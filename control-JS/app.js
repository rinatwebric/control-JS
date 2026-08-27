const extractNumbers = (str) => {
  const regex = /\d/g;
  const matches = str.match(regex);
  return matches ? matches.map(Number) : [];
}

console.log(extractNumbers("fdh643242g"));

// function finobachi

// const printFibonacci = (a = 0, b = 1) => {
//   console.log(a);

//   if (a >= 144) return;

//   setTimeout(() => {
//     printFibonacci(b, a + b);
//   }, 1000);
// };

// printFibonacci();

// await try catch

const BASE_URL = "https://fakestoreapi.com/products";

const fetchProducts = async () => {
  try {
    const response = await fetch(BASE_URL);
    const products = await response.json();
    products.forEach(product => {
      console.log(product.title);
    });
  } catch (error) {
    console.error("Error fetching products:", error);
  }
};

fetchProducts();

// ДЕЛЕГИРОВНИЕ

const container = document.querySelector("div"); 

container.addEventListener("click", (event) => {
  if (event.target.tagName === "BUTTON") {
    document.body.style.backgroundColor = event.target.textContent;
  }
});

// 5 ЗАДАЧА

const clickButton = document.querySelector(".click-btn");
  const block = document.querySelector(".block");

  clickButton.addEventListener("click", () => {
    if (block.style.display === "none") {
      block.style.display = "block";
    } else {
      block.style.display = "none";
    }
  });

// 6 ЗАДАЧА

const counterElement = document.getElementById("counter");
    let count = 0;

    const intervalId = setInterval(() => {
      count++;
      counterElement.textContent = count;
      if (count >= 100) {
        clearInterval(intervalId);
      }
    }, 1);

// 7 ЗАДАЧА

const loadBtn = document.getElementById("load-btn");

    const mockData = [
      { id: 1, name: "Ринат", role: "Developer" },
      { id: 2, name: "Азат", role: "Designer" }
    ];
    
    const jsonUrl = "data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(mockData));

    const fetchData = async () => {
      try {
        const response = await fetch(jsonUrl);

        if (!response.ok) {
          throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        const data = await response.json();
        console.log("Полученные данные:", data);
      } catch (error) {
        console.error("Ошибка при получении данных:", error);
      }
    };

    loadBtn.addEventListener("click", fetchData);