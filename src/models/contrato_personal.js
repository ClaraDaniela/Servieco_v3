const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('contrato_personal', {
    Contrato_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'contrato',
        key: 'id_contrato'
      }
    },
    Personal_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'personal',
        key: 'id_personal'
      }
    }
  }, {
    sequelize,
    tableName: 'contrato_personal',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "Contrato_id" },
          { name: "Personal_id" },
        ]
      },
      {
        name: "fk_Contrato_has_Personal_Personal1_idx",
        using: "BTREE",
        fields: [
          { name: "Personal_id" },
        ]
      },
      {
        name: "fk_Contrato_has_Personal_Contrato1_idx",
        using: "BTREE",
        fields: [
          { name: "Contrato_id" },
        ]
      },
    ]
  });
};
