const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('material_manifiesto', {
    Material_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'material',
        key: 'id_material'
      }
    },
    Manifiesto_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'manifiesto',
        key: 'id_manifiesto'
      }
    }
  }, {
    sequelize,
    tableName: 'material_manifiesto',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "Material_id" },
          { name: "Manifiesto_id" },
        ]
      },
      {
        name: "fk_Material_has_Manifiesto_Manifiesto1_idx",
        using: "BTREE",
        fields: [
          { name: "Manifiesto_id" },
        ]
      },
      {
        name: "fk_Material_has_Manifiesto_Material1_idx",
        using: "BTREE",
        fields: [
          { name: "Material_id" },
        ]
      },
    ]
  });
};
