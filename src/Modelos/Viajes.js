const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('Viajes', {
    CodigoViaje: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    FechaViaje: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    Cliente: {
      type: DataTypes.STRING(128),
      allowNull: false
    },
    PrecioViaje: {
      type: DataTypes.DECIMAL(18,2),
      allowNull: false
    },
    PagoChofer: {
      type: DataTypes.DECIMAL(18,2),
      allowNull: false
    },
    PagoCombustible: {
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
    DescripcionViaje: {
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
    tableName: 'Viajes',
    schema: 'Tc',
    timestamps: false,
    indexes: [
      {
        name: "Pk_TcViajes_CodigoViaje",
        unique: true,
        fields: [
          { name: "CodigoViaje" },
        ]
      },
    ]
  });
};
