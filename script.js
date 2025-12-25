        var ul = document.getElementById("list-container");
      var input = document.getElementById("input");
      var addBtn = document.querySelector(".add-btn");

      var editItem = null;

      function add() {
        if (input.value === "") {
          alert("Enter a task");
          return;
        }

        // UPDATE
        if (editItem !== null) {
          editItem.firstChild.textContent = input.value;
          editItem = null;
          addBtn.innerText = "Add";
        }
        // ADD
        else {
          var listitem = document.createElement("li");
          listitem.innerHTML =
            input.value +
            `<span>
            <button class="edit-btn" onclick="edititem(event)">Edit</button>
            <button class="delete-btn" onclick="deleteitem(event)">Delete</button>
          </span>`;

          ul.append(listitem);
        }

        input.value = "";
      }

      function deleteitem(event) {
        event.target.closest("li").remove();
      }

      function edititem(event) {
        editItem = event.target.closest("li");
        input.value = editItem.firstChild.textContent;
        addBtn.innerText = "Update";
      }
