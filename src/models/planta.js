const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('planta', {
    id_planta: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    id_cliente: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'generador',
        key: 'codigo'
      }
    },
    Direccion_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'direccion',
        key: 'id_direccion'
      }
    },
    tipo_plataforma: {
      type: DataTypes.STRING(45),
      allowNull: true
    },
    requisitos_ingreso: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    tiene_plataforma: {
      type: DataTypes.TINYINT,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'planta',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id_planta" },
        ]
      },
      {
        name: "fk_Planta_Cliente1_idx",
        using: "BTREE",
        fields: [
          { name: "id_cliente" },
        ]
      },
      {
        name: "fk_Planta_Direccion1_idx",
        using: "BTREE",
        fields: [
          { name: "Direccion_id" },
        ]
      },
    ]
  });
};
