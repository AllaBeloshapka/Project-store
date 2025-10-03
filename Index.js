const products = [
  {
    id: 1,
    type: "Jeans",
    gender: "men",
    price: 250,
    status: "In waiting",
    imgUrl: "assets/1.jpg",
  },
  {
    id: 2,
    type: "Jeans",
    gender: "women",
    price: 220,
    status: "In stock",
    imgUrl: "assets/2.jpg",
  },
  {
    id: 3,
    type: "Jeans",
    gender: "men",
    price: 270,
    status: "In stock",
    imgUrl: "assets/3.png",
  },
  {
    id: 4,
    type: "Jeans",
    gender: "women",
    price: 230,
    status: "Out of stock",
    imgUrl: "assets/4.png",
  },
  {
    id: 5,
    type: "T-shirt",
    gender: "men",
    price: 800,
    status: "In stock",
    imgUrl: "assets/5.jpg",
  },
  {
    id: 6,
    type: "T-shirt",
    gender: "women",
    price: 700,
    status: "In stock",
    imgUrl: "assets/6.webp",
  },
  {
    id: 7,
    type: "T-shirt",
    gender: "men",
    price: 900,
    status: "In stock",
    imgUrl: "assets/7.webp",
  },
  {
    id: 8,
    type: "T-shirt",
    gender: "women",
    price: 750,
    status: "Out of stock",
    imgUrl: "assets/8.avif",
  },
  {
    id: 9,
    type: "Jacket",
    gender: "men",
    price: 400,
    status: "In stock",
    imgUrl: "assets/9.webp",
  },
  {
    id: 10,
    type: "Jacket",
    gender: "women",
    price: 350,
    status: "In stock",
    imgUrl: "assets/10.webp",
  },
  {
    id: 11,
    type: "Jacket",
    gender: "men",
    price: 420,
    status: "In stock",
    imgUrl: "assets/11.png",
  },
  {
    id: 12,
    type: "Jacket",
    gender: "women",
    price: 370,
    status: "Out of stock",
    imgUrl: "assets/12.png",
  },
  {
    id: 13,
    type: "Sweater",
    gender: "men",
    price: 180,
    status: "In stock",
    imgUrl: "assets/13.png",
  },
  {
    id: 14,
    type: "Sweater",
    gender: "women",
    price: 160,
    status: "In stock",
    imgUrl: "assets/14.png",
  },
  {
    id: 15,
    type: "Sweater",
    gender: "men",
    price: 200,
    status: "In stock",
    imgUrl: "assets/15.png",
  },
  {
    id: 16,
    type: "Sweater",
    gender: "women",
    price: 170,
    status: "Out of stock",
    imgUrl: "assets/16.png",
  },
  {
    id: 17,
    type: "Jeans",
    gender: "men",
    price: 260,
    status: "In stock",
    imgUrl: "assets/17.png",
  },
  {
    id: 18,
    type: "Jeans",
    gender: "women",
    price: 240,
    status: "In stock",
    imgUrl: "assets/18.png",
  },
  {
    id: 19,
    type: "Jeans",
    gender: "men",
    price: 280,
    status: "Out of stock",
    imgUrl: "assets/19.png",
  },
  {
    id: 20,
    type: "Jeans",
    gender: "women",
    price: 250,
    status: "In stock",
    imgUrl: "assets/20.png",
  },
  {
    id: 21,
    type: "T-shirt",
    gender: "men",
    price: 850,
    status: "In stock",
    imgUrl: "assets/21.webp",
  },
  {
    id: 22,
    type: "T-shirt",
    gender: "women",
    price: 720,
    status: "Out of stock",
    imgUrl: "assets/22.png",
  },
  {
    id: 23,
    type: "T-shirt",
    gender: "men",
    price: 920,
    status: "In stock",
    imgUrl: "assets/23.png",
  },
  {
    id: 24,
    type: "T-shirt",
    gender: "women",
    price: 780,
    status: "In stock",
    imgUrl: "assets/24.webp",
  },
  {
    id: 25,
    type: "Jacket",
    gender: "men",
    price: 410,
    status: "Out of stock",
    imgUrl: "assets/25.png",
  },
  {
    id: 26,
    type: "Jacket",
    gender: "women",
    price: 360,
    status: "In stock",
    imgUrl: "assets/26.jpg",
  },
  {
    id: 27,
    type: "Jacket",
    gender: "men",
    price: 430,
    status: "In stock",
    imgUrl: "assets/27.png",
  },
  {
    id: 28,
    type: "Jacket",
    gender: "women",
    price: 380,
    status: "Out of stock",
    imgUrl: "assets/28.png",
  },
  {
    id: 29,
    type: "Sweater",
    gender: "men",
    price: 190,
    status: "In stock",
    imgUrl: "assets/29.png",
  },
  {
    id: 30,
    type: "Sweater",
    gender: "women",
    price: 175,
    status: "In stock",
    imgUrl: "assets/30.png",
  },
];

// находим доступ
const CONTENT_MAIN = document.querySelector(".main");

// Функция для отображения продуктов
function displayProducts(productsToShow) {
    // Очищаем основной контент 
    const cards = document.querySelectorAll(".card");
    //находит ВСЕ существующие на странице элементы с классом card
    //  и возвращает их в виде коллекции (NodeList)
    cards.forEach(card => card.remove());
    //перебирает каждый элемент этой коллекции
    //  и удаляет его из DOM (Document Object Model).
    
    // Отображаем отфильтрованные продукты
    productsToShow.forEach((product) => {
        const CARD = document.createElement("div"); //новый HTML-элемент <div>
        CARD.className = "card";

        // создаём элемент КАРТИНКА
        const AVATAR = document.createElement("img");
        AVATAR.src = product.imgUrl; // ссылка на картинку
        AVATAR.alt = "avatar"; // если фото не загружается
        AVATAR.className = "foto"; // имя класса для стилей

        // создаём данные о продукте в карточке
        const INFO_TYPE = document.createElement("h2");
        INFO_TYPE.textContent = `${product.type}`; // передаем данные о товаре по ключу

        const INFO_GENDER = document.createElement("p");
        INFO_GENDER.textContent = `Gender: ${product.gender}`;

        const INFO_PRISE = document.createElement("p");
        INFO_PRISE.textContent = `Prise: ${product.price} USD`;

        const INFO_STATUS = document.createElement("p");
        INFO_STATUS.textContent = `Status: ${product.status}`;

        if (product.status === "Out of stock") { // статус - если нет в наличии, то подсвечивает красным
            INFO_STATUS.style.color = "red";
        } else if (product.status === "In stock"){
            INFO_STATUS.style.color = "green";
        } else {
            INFO_STATUS.style.color = "grey";
        }

        INFO_PRISE.style.fontWeight = "bold"; // price - жирный текст

        // добавляем элементы в блок КАРТОЧКА
        CARD.appendChild(AVATAR);
        CARD.appendChild(INFO_TYPE);
        CARD.appendChild(INFO_GENDER);
        CARD.appendChild(INFO_PRISE);
        CARD.appendChild(INFO_STATUS);

        CONTENT_MAIN.appendChild(CARD);
    });
}

// Изначально отображаем все продукты
displayProducts(products);

// Добавляем фильтры
// Добавляем элементы формы для фильтров
const FILTER_BLOCK = document.createElement("form");
FILTER_BLOCK.className = "filter_form";

// Добавляем элемент формы для выбора по полу
const LABEL_GENDER = document.createElement("p");
LABEL_GENDER.textContent = "Enter gender:";

const FILTER_GENDER = document.createElement("select");   //окошко с выпадающим списком для выбора
FILTER_GENDER.className = "filter_block";
FILTER_GENDER.name = "gender";

const genderOptions = ["", "men", "women"];
genderOptions.forEach((gender) => {
    const option = document.createElement("option");
    option.value = gender;  // Это значение атрибута value 
    //  Именно оно отправляется на сервер при отправке формы
    option.textContent = gender;  // задаёт видимый текст внутри тега <option>.
    //  Это то, что увидит пользователь в выпадающем списке.
    FILTER_GENDER.appendChild(option);   // ложим выбор в блок фильтра
});

// Добавляем элемент формы для фильтра выбора по цене
const LABEL_PRICE = document.createElement("p");
LABEL_PRICE.textContent = "Enter a price range:";

const FILTER_PRICE = document.createElement("select");
FILTER_PRICE.className = "filter_block";
FILTER_PRICE.name = "price";

const priceOptions = ["", "0-200$", "200-400$", "400-600$"];
priceOptions.forEach((price) => {
    const option = document.createElement("option");
    option.value = price;
    option.textContent = price;
    FILTER_PRICE.appendChild(option);
});

// Добавляем элемент формы для фильтра выбора по категории продукта
const LABEL_PRODUCT = document.createElement("p");
LABEL_PRODUCT.textContent = "Enter product:";

const FILTER_PRODUCT = document.createElement("select");
FILTER_PRODUCT.className = "filter_block";
FILTER_PRODUCT.name = "product";

const productOptions = ["", "Jeans", "T-shirt", "Jacket", "Sweater"];
productOptions.forEach((product) => {
    const option = document.createElement("option");
    option.value = product;
    option.textContent = product;
    FILTER_PRODUCT.appendChild(option);
});

// Кнопка для запуска фильтра
const SEARCH_PRODUCT = document.createElement("button");
SEARCH_PRODUCT.textContent = "Search";    // текст на кнопке
SEARCH_PRODUCT.type = "submit";   // submit - подтвердить выбор и отправить данные на сервер
SEARCH_PRODUCT.className = "filter_button";    // имя кнопки

// добавляем элементы в блок ФОРМА ДЛЯ ФИЛЬТРОВ
FILTER_BLOCK.appendChild(LABEL_GENDER);
FILTER_BLOCK.appendChild(FILTER_GENDER);
FILTER_BLOCK.appendChild(LABEL_PRICE);
FILTER_BLOCK.appendChild(FILTER_PRICE);
FILTER_BLOCK.appendChild(LABEL_PRODUCT);
FILTER_BLOCK.appendChild(FILTER_PRODUCT);
FILTER_BLOCK.appendChild(SEARCH_PRODUCT);

// Слушаем событие "submit" у формы (кнопка Search) 
FILTER_BLOCK.addEventListener("submit", (event) => {
  // event это объект события Он автоматически создаётся браузером при возникновении события
    event.preventDefault();   // останавливает обновление страницы
    
    // Получаем значения фильтров
    const selectedGender = FILTER_GENDER.value;
    const selectedPrice = FILTER_PRICE.value;
    const selectedProduct = FILTER_PRODUCT.value;
    
    // Фильтруем продукты
    let filteredProducts = products;   // копируем массив
    
    // Фильтр по полу
    if (selectedGender) {    // оставляем толь только то, что выбрал клиент
        filteredProducts = filteredProducts.filter(product => product.gender === selectedGender);   // сохраняет в новый массив то, что соответствует
    }
    
    // Фильтр по цене
    if (selectedPrice) {    // true или false
        const [minPrice, maxPrice] = selectedPrice.replace('$', '').split('-').map(Number);
        filteredProducts = filteredProducts.filter(product => product.price >= minPrice && product.price <= maxPrice);
    }
    //selectedPrice.replace('$', '') — убирает знак доллара из строки
    //  (например, "200-400$" -> "200-400").
    //.split('-') — разбивает строку по дефису, получая массив ["200", "400"].
    //.map(Number) — преобразует строки в массиве в числа [200, 400].
   // const [minPrice, maxPrice] = ... — деструктуризация, записывает первое число в minPrice,
   //  второе — в maxPrice.
    //filter оставляет только те товары, цена которых попадает в полученный диапазон.


    
    // Фильтр по категории товара
    if (selectedProduct) {
        filteredProducts = filteredProducts.filter(product => product.type === selectedProduct);
    }
    
    // Отображаем отфильтрованные продукты
    displayProducts(filteredProducts);
    //После применения всех фильтров функция displayProducts вызывается
    //  с получившимся отфильтрованным массивом.
    //  Она очищает контейнер и отображает только подходящие товары.
});

// Вставляем форму в блок MAIN в начало, чтобы пользователь сразу мог конкретизировать, что он ищет
CONTENT_MAIN.before(FILTER_BLOCK);
//.before() метод вставляет один или несколько узлов перед самим элементом, у которого вызван метод.

// Чем отличается от других методов
// .appendChild(elem) — вставляет внутрь элемента, в конец.
// .prepend(elem) — вставляет внутрь элемента, в начало.
// .after(elem) — вставляет сразу после элемента.
// .replaceWith(elem) — заменяет элемент целиком.
// .before(elem) — вставляет перед элементом (на том же уровне).


//Кнопка прокрутки вверх
// Находим кнопку
const UP_BUTTON = document.querySelector(".up-button");

// Слушаем событие
UP_BUTTON.addEventListener("click", () => {
    window.scrollTo({
        top: 0, // координата 0 --- это верх страницы
        behavior: "smooth" // чтобы прокручивалось плавно
    });
});