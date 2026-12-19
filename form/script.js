let products = [
    {
        id: 1,
        code: "PRD001",
        name: "Coca Cola",
        category: "Drink",
        costPrice: 0.50,
        salePrice: 1.00,
        quantity: 100,
        minStock: 10,
        status: true
    },
    {
        id: 2,
        code: "PRD002",
        name: "Sting",
        category: "Drink",
        costPrice: 0.60,
        salePrice: 1.20,
        quantity: 50,
        minStock: 10,
        status: true
    },
    {
        id: 3,
        code: "PRD003",
        name: "Indomie",
        category: "Food",
        costPrice: 0.40,
        salePrice: 0.75,
        quantity: 5,
        minStock: 10,
        status: false
    }
];

function renderProducts() {

    let html = "";

    products.map(
        (p) => {

            return(

                html += `
            <tr>
                <td>${p.id}</td>
                <td>${p.code}</td>
                <td>${p.name}</td>
                <td>${p.category}</td>
                <td>$${p.costPrice.toFixed(2)}</td>
                <td>$${p.salePrice.toFixed(2)}</td>
                <td>${p.quantity}</td>
                <td>${p.minStock}</td>

                <td>
                    <div class="form-check form-switch">
                        <input
                            class="form-check-input"
                            type="checkbox"
                            ${p.status ? "checked" : ""}
                            onchange="toggleStatus(${p.id}, this.checked)"
                        >
                        <span class="${p.status ? "status-active" : "status-inactive"}">
                            ${p.status ? "Active" : "Inactive"}
                        </span>
                    </div>
                </td>

                <td>
                    <button class="btn btn-sm btn-warning"
                        onclick="editProduct(${p.id})">
                        Edit
                    </button>

                    <button class="btn btn-sm btn-danger"
                        onclick="deleteProduct(${p.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `
            );

        }
    );

    document.getElementById("productList").innerHTML =
        html || `<tr><td colspan="10" class="text-center">No products available</td></tr>`;
}

// toggle form
function toggleForm() {

    let form = document.getElementById("formSection");
    let button = document.getElementById("toggleText");

    if (form.style.display === "block") {

        form.style.display = "none";
        button.innerText = "+ Create Product";

    } else {

        form.style.display = "block";
        button.innerText = "Close Form";

    }
}

// create and update
function saveProduct() {

    let editId = document.getElementById("editId").value;

    let product = {
        code: document.getElementById("code").value.trim(),
        name: document.getElementById("name").value.trim(),
        category: document.getElementById("category").value,
        costPrice: Number(document.getElementById("costPrice").value),
        salePrice: Number(document.getElementById("salePrice").value),
        quantity: Number(document.getElementById("quantity").value),
        minStock: Number(document.getElementById("minStock").value),
        status: document.getElementById("status").checked
    };

    if (
        !product.code ||
        !product.name ||
        document.getElementById("costPrice").value === "" ||
        document.getElementById("salePrice").value === "" ||
        document.getElementById("quantity").value === "" ||
        document.getElementById("minStock").value === "" ||
        !Object.values(product).slice(3, 7).every(Number.isFinite) ||
        product.costPrice < 0 ||
        product.salePrice < 0 ||
        product.quantity < 0 ||
        product.minStock < 0
    ) {
        alert("Please enter valid product information!");
        return;
    }

    let duplicate = products.some(p =>
        p.code.toLowerCase() === product.code.toLowerCase() &&
        p.id !== Number(editId)
    );

    if (duplicate) {
        alert("Product code already exists!");
        return;
    }

    if (editId) {

        products = products.map(p =>
            p.id === Number(editId)
                ? { ...p, ...product }
                : p
        );

    } else {

        products.push({
            id: products.length
                ? Math.max(...products.map(p => p.id)) + 1
                : 1,
            ...product
        });
    }

    renderProducts();
    resetForm();

    document.getElementById("formSection").style.display = "none";
    document.getElementById("toggleText").innerText = "+ Create Product";
}

// edit
function editProduct(id) {

    let p = products.find(p => p.id === id);

    document.getElementById("editId").value = p.id;
    document.getElementById("code").value = p.code;
    document.getElementById("name").value = p.name;
    document.getElementById("category").value = p.category;
    document.getElementById("costPrice").value = p.costPrice;
    document.getElementById("salePrice").value = p.salePrice;
    document.getElementById("quantity").value = p.quantity;
    document.getElementById("minStock").value = p.minStock;
    document.getElementById("status").checked = p.status;

    document.getElementById("formTitle").innerText = "Update Product";

    document.getElementById("formSection").style.display = "block";
    document.getElementById("toggleText").innerText = "Close Form";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// delete
function deleteProduct(id) {

    if (confirm("Delete this product?")) {

        products = products.filter(p => p.id !== id);

        renderProducts();
    }
}

// status
function toggleStatus(id, checked) {

    products = products.map(p =>
        p.id === id
            ? { ...p, status: checked }
            : p
    );

    renderProducts();
}

// reset
function resetForm() {

    document.getElementById("editId").value = "";
    document.getElementById("code").value = "";
    document.getElementById("name").value = "";
    document.getElementById("category").value = "Drink";
    document.getElementById("costPrice").value = "";
    document.getElementById("salePrice").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("minStock").value = "";
    document.getElementById("status").checked = true;

    document.getElementById("formTitle").innerText = "Create Product";
}

renderProducts();
