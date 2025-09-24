const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('contrato_servicio', {
    Contrato_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'contrato',
        key: 'id_contrato'
      }
    },
    Servicio_codigo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'servicio',
        key: 'codigo'
      }
    }
  }, {
    sequelize,
    tableName: 'contrato_servicio',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "Contrato_id" },
          { name: "Servicio_codigo" },
        ]
      },
      {
        name: "fk_Contrato_has_Servicio_Servicio1_idx",
        using: "BTREE",
        fields: [
          { name: "Servicio_codigo" },
        ]
      },
      {
        name: "fk_Contrato_has_Servicio_Contrato1_idx",
        using: "BTREE",
        fields: [
          { name: "Contrato_id" },
        ]
      },
    ]
  });
};
