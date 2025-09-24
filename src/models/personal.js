const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('personal', {
    id_personal: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    apellido: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    id_tipo_personal: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'tipo_personal',
        key: 'id_tipo_personal'
      }
    }
  }, {
    sequelize,
    tableName: 'personal',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id_personal" },
        ]
      },
      {
        name: "fk_Personal_Tipo_Personal1_idx",
        using: "BTREE",
        fields: [
          { name: "id_tipo_personal" },
        ]
      },
    ]
  });
};
