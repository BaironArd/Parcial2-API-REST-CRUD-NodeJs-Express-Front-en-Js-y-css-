class User {
  constructor(id, usuario, password, activo) {
    this.id = id;
    this.usuario = usuario;
    this.password = password;
    this.activo = activo;
  }
}

module.exports = User;