const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('Mantenimiento', {
    CodigoMantenimiento: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    FechaMantenimiento: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    Responsable: {
      type: DataTypes.STRING(128),
      allowNull: false
    },
    ManoObra: {
      type: DataTypes.DECIMAL(18,2),
      allowNull: false
    },
    CostoRepuestos: {
      type: DataTypes.DECIMAL(18,2),
      allowNull: false
    },
    Imprevistos: {
      type: DataTypes.DECIMAL(18,2),
      allowNull: false,
      defaultValue: 0
    },
    Estado: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 1
    },
    DescripcionMantenimiento: {
      type: DataTypes.STRING(512),
      allowNull: true
    },
    Usuario: {
      type: DataTypes.STRING(32),
      allowNull: true
    },
    CodigoUsuario: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'Mantenimiento',
    schema: 'Op',
    timestamps: false,
    indexes: [
      {
        name: "Pk_TcMantenimiento_CodigoMantenimiento",
        unique: true,
        fields: [
          { name: "CodigoMantenimiento" },
        ]
      },
    ]
  });
};
