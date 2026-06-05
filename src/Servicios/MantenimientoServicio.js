const Sequelize = require('sequelize');
const BaseDatos = require('../BaseDatos/ConexionBaseDatos');
const { Op } = Sequelize;
const Modelo = require('../Modelos/Mantenimiento')(BaseDatos, Sequelize.DataTypes);
const { LanzarError } = require('../Utilidades/ErrorServicios');

const CodigoModelo = 'CodigoMantenimiento';
const FechaModelo = 'FechaMantenimiento';
const ResponsableModelo = 'Responsable';

const Listado = async (CodigoUsuario) => {
  try {
    const registros = await Modelo.findAll({
      attributes: [
        'CodigoMantenimiento',

        [
          Sequelize.literal(
            "CONVERT(varchar(10), FechaMantenimiento, 23)"
          ),
          'FechaMantenimiento'
        ],

        'Responsable',
        'ManoObra',
        'CostoRepuestos',
        'Imprevistos',
        'Estado',
        'DescripcionMantenimiento',
        'CodigoUsuario' // 👈 recomendable
      ],
      where: {
        CodigoUsuario, // 🔐 FILTRO POR USUARIO
        Estado: {
          [Op.in]: [1, 2, 3]
        }
      },
      raw: true
    });

    return registros;
  } catch (error) {
    LanzarError(error);
  }
};

const ObtenerPorCodigo = async (Codigo) => {
  const Objeto = await Modelo.findOne({
    where: { [CodigoModelo]: Codigo }
  });

  if (!Objeto) LanzarError('Registro no encontrado', 404);
  return Objeto;
};

const Buscar = async (TipoBusqueda, ValorBusqueda) => {
  switch (parseInt(TipoBusqueda)) {
    case 1: // Buscar por responsable
      return await Modelo.findAll({
        where: {
          [ResponsableModelo]: { [Sequelize.Op.like]: `%${ValorBusqueda}%` },
          Estado: [1, 2]
        }
      });

    case 2: // Ordenar por fecha
      return await Modelo.findAll({
        where: { Estado: [1, 2] },
        order: [[FechaModelo, 'DESC']]
      });

    default:
      LanzarError('Tipo de búsqueda inválido', 400);
  }
};

const Crear = async (Datos) => {
  return await Modelo.create(Datos);
};

const Editar = async (Codigo, Datos) => {
  const Objeto = await Modelo.findOne({
    where: { [CodigoModelo]: Codigo }
  });

  if (!Objeto) LanzarError('Registro no encontrado', 404);

  await Objeto.update(Datos);
  return Objeto;
};

const Eliminar = async (Codigo) => {
  const Objeto = await Modelo.findOne({
    where: { [CodigoModelo]: Codigo }
  });

  if (!Objeto) LanzarError('Registro no encontrado', 404);

  await Objeto.destroy();
  return Objeto;
};

module.exports = {
  Listado,
  ObtenerPorCodigo,
  Buscar,
  Crear,
  Editar,
  Eliminar
};
