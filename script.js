const addBtn = document.getElementById("add-btn");
const input = document.getElementById("input");
const unorderedList = document.getElementById("un-list");

addBtn.addEventListener("click", () => {
  if (input.value === "") {
    alert("Enter a task first");
  } else {
    let li = document.createElement("li");
    li.textContent = input.value;
    unorderedList.appendChild(li);
    let span = document.createElement("span");
    span.textContent = "🗑️";
    li.appendChild(span);
    span.addEventListener("click", () => {
      unorderedList.removeChild(li);
      let;
    });
  }
  input.value = "";
});

unorderedList.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("strike");
  }
});
