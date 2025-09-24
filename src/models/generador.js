const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('generador', {
    codigo: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    razon_social: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    CUIT: {
      type: DataTypes.STRING(11),
      allowNull: false,
      unique: "CUIT_UNIQUE"
    },
    tipo_contribucion: {
      type: DataTypes.STRING(45),
      allowNull: true
    },
    acepta_FCE: {
      type: DataTypes.TINYINT,
      allowNull: true
    },
    orden_compra: {
      type: DataTypes.TINYINT,
      allowNull: true
    },
    fecha_alta: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    estado: {
      type: DataTypes.TINYINT,
      allowNull: true
    },
    direccion_fiscal_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'direccion',
        key: 'id_direccion'
      }
    },
    moneda_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'moneda',
        key: 'id_moneda'
      }
    },
    id_empresa: {
      type: DataTypes.STRING(10),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'generador',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "codigo" },
        ]
      },
      {
        name: "CUIT_UNIQUE",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "CUIT" },
        ]
      },
      {
        name: "fk_Cliente_Direccion1_idx",
        using: "BTREE",
        fields: [
          { name: "direccion_fiscal_id" },
        ]
      },
      {
        name: "fk_Cliente_Moneda1_idx",
        using: "BTREE",
        fields: [
          { name: "moneda_id" },
        ]
      },
    ]
  });
};
