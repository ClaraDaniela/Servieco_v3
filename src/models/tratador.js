const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('tratador', {
    id_tratador: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    Direccion_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'direccion',
        key: 'id_direccion'
      }
    }
  }, {
    sequelize,
    tableName: 'tratador',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id_tratador" },
        ]
      },
      {
        name: "fk_Tratador_Direccion1_idx",
        using: "BTREE",
        fields: [
          { name: "Direccion_id" },
        ]
      },
    ]
  });
};
