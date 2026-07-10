let count = 0;

function addBook() {

    let title = document.getElementById("title").value.trim();
    let author = document.getElementById("author").value.trim();
    let isbn = document.getElementById("isbn").value.trim();

    if (title === "" || author === "" || isbn === "") {
        alert("Please fill all fields!");
        return;
    }

    let table = document.getElementById("bookList");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = title;
    row.insertCell(1).innerHTML = author;
    row.insertCell(2).innerHTML = isbn;

    row.insertCell(3).innerHTML =
        "<button class='delete-btn' onclick='deleteBook(this)'>Delete</button>";

    count++;
    document.getElementById("count").innerHTML = count;

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("isbn").value = "";
}

function deleteBook(button) {

    button.parentElement.parentElement.remove();

    count--;
    document.getElementById("count").innerHTML = count;
}

function searchBook() {

    let input = document.getElementById("search").value.toLowerCase();

    let rows = document.getElementById("bookList").getElementsByTagName("tr");

    for (let i = 0; i < rows.length; i++) {

        let title = rows[i].cells[0].innerText.toLowerCase();
        let author = rows[i].cells[1].innerText.toLowerCase();
        let isbn = rows[i].cells[2].innerText.toLowerCase();

        if (
            title.includes(input) ||
            author.includes(input) ||
            isbn.includes(input)
        ) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }
}