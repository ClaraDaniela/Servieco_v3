const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('contrato_maquina', {
    Contrato_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'contrato',
        key: 'id_contrato'
      }
    },
    Maquina_codigo: {
      type: DataTypes.STRING(25),
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'maquina',
        key: 'codigo'
      }
    }
  }, {
    sequelize,
    tableName: 'contrato_maquina',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "Contrato_id" },
          { name: "Maquina_codigo" },
        ]
      },
      {
        name: "fk_Contrato_has_Maquina_Maquina1_idx",
        using: "BTREE",
        fields: [
          { name: "Maquina_codigo" },
        ]
      },
      {
        name: "fk_Contrato_has_Maquina_Contrato1_idx",
        using: "BTREE",
        fields: [
          { name: "Contrato_id" },
        ]
      },
    ]
  });
};
