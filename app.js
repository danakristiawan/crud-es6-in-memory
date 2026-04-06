class UserCRUD {
  constructor() {
    this.users = [];
    this.id = 1;
  }

  // CREATE
  create(name) {
    const user = {
      id: this.id++,
      name,
    };
    this.users.push(user);
  }

  // READ
  read() {
    return this.users;
  }

  // UPDATE
  update(id, newName) {
    const user = this.users.find((u) => u.id === id);
    if (user) {
      user.name = newName;
    }
  }

  // DELETE
  delete(id) {
    this.users = this.users.filter((u) => u.id !== id);
  }
}

const crud = new UserCRUD();

// render data
const render = () => {
  const list = document.getElementById("userList");
  list.innerHTML = "";

  crud.read().forEach((user) => {
    list.innerHTML += `
      <li>
        ${user.id} ${user.name}
        <button onclick="editUser(${user.id})">Edit</button>
        <button onclick="deleteUser(${user.id})">Delete</button>
      </li>
    `;
  });
};

// tambah user
const addUser = () => {
  const name = document.getElementById("name").value;
  crud.create(name);
  document.getElementById("name").value = "";
  render();
};

// edit user
const editUser = (id) => {
  const newName = prompt("Nama baru:");
  crud.update(id, newName);
  render();
};

// hapus user
const deleteUser = (id) => {
  crud.delete(id);
  render();
};
