const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('contacto', {
    contactoId: {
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
    cargo: {
      type: DataTypes.STRING(45),
      allowNull: true
    },
    id_planta: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'planta',
        key: 'id_planta'
      }
    },
    id_tipo_contacto: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'tipo_contacto',
        key: 'id_tipo_contacto'
      }
    }
  }, {
    sequelize,
    tableName: 'contacto',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "contactoId" },
        ]
      },
      {
        name: "fk_Contacto_Planta1_idx",
        using: "BTREE",
        fields: [
          { name: "id_planta" },
        ]
      },
      {
        name: "fk_Contacto_Tipo_contacto1_idx",
        using: "BTREE",
        fields: [
          { name: "id_tipo_contacto" },
        ]
      },
    ]
  });
};
