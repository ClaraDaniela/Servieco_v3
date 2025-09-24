const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('contrato', {
    id_contrato: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    estado: {
      type: DataTypes.TINYINT,
      allowNull: true
    },
    frecuencia: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    comentarios: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    condicion_pago: {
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
    }
  }, {
    sequelize,
    tableName: 'contrato',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id_contrato" },
        ]
      },
      {
        name: "fk_Contrato_Planta1_idx",
        using: "BTREE",
        fields: [
          { name: "id_planta" },
        ]
      },
    ]
  });
};
