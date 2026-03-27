let mockdata = [
    {
        id: 1,
        name: "Laptop Dell XPS 13",
        price: 28500000,
        inventory: 10,
    },
    {
        id: 2,
        name: "Iphone 17 pro max",
        price: 27000000,
        inventory: 14,
    },
    {
        id: 3,
        name: "Áo khoác thu đông",
        price: 260000,
        inventory: 22,
    },
];

if (!localStorage.getItem("items")) {
    localStorage.setItem("items", JSON.stringify(mockdata));
}

let items = JSON.parse(localStorage.getItem("items")) || [];

let indexEdit = null;

// DOM
const tbodyElement = document.querySelector("#tbody");
const iNameInput = document.querySelector("#iName");
const iPriceInput = document.querySelector("#iPrice");
const iStockInput = document.querySelector("#iStock");
const btnSubmitElement = document.querySelector("#btnSubmit");
const searchInput = document.querySelector("#searchInput")

// Hiển thị
const renderItem = () => {
    let itemHtml = "";

    items.forEach((element, index) => {
        itemHtml += `
        <tr>
            <td>${element.id}</td>
            <td class="td-name">${element.name}</td>
            <td class="td-price">${element.price}</td>
            <td style="font-weight:700">${element.inventory}</td>
            <td class="td-actions">
                <button class="btn btn-sm btn-edit" onclick="handleEdit(${index})">Sửa</button>
                <button class="btn btn-sm btn-del" onclick="handleDelete(${index})">Xoá</button>
            </td>
        </tr>`;
    });

    tbodyElement.innerHTML = itemHtml;
};

// Thêm
btnSubmitElement.addEventListener("click", (event) => {
    event.preventDefault();

    if (!iNameInput.value) {
        alert("Tên không được để trống");
        return;
    }

    if (!iPriceInput.value || iPriceInput.value < 0) {
        alert("Giá không hợp lệ");
        return;
    }

    if (!iStockInput.value || iStockInput.value < 0) {
        alert("Tồn kho không hợp lệ");
        return;
    }

    if (indexEdit !== null) {
        items[indexEdit].name = iNameInput.value;
        items[indexEdit].price = Number(iPriceInput.value);
        items[indexEdit].inventory = Number(iStockInput.value);

        indexEdit = null;
        btnSubmitElement.textContent = "Thêm";
    } else {
        const newItem = {
            id: items.length ? items[items.length - 1].id + 1 : 1,
            name: iNameInput.value,
            price: Number(iPriceInput.value),
            inventory: Number(iStockInput.value),
        };

        items.push(newItem);
    }

    localStorage.setItem("items", JSON.stringify(items));
    renderItem();

    iNameInput.value = "";
    iPriceInput.value = "";
    iStockInput.value = "";
});

// Xoá
const handleDelete = (index) => {
    const confirmDelete = confirm(`Xoá ${items[index].name}?`);
    if (confirmDelete) {
        items.splice(index, 1);
        localStorage.setItem("items", JSON.stringify(items));
        renderItem();
    }
};

// Sửa
const handleEdit = (index) => {
    indexEdit = index;

    iNameInput.value = items[index].name;
    iPriceInput.value = items[index].price;
    iStockInput.value = items[index].inventory;

    btnSubmitElement.textContent = "Cập nhật";
};

const searchItem = () => {
  const keyword = searchInput.value.toLowerCase();

  const filtered = items.filter((item) =>
    item.title.toLowerCase().includes(keyword)
  );

  renderItem(filtered)
};

renderItem();