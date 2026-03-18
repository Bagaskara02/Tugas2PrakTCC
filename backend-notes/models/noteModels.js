
const NoteSchema = require("../schema/Note");

const findAll = async () => {
  return await NoteSchema.findAll({
    attributes: ["id", "judul", "isi", "tanggal_dibuat"],
  });
};

const create = async (noteData) => {
  return await NoteSchema.create(noteData);
};

const findById = async (id) => {
  return await NoteSchema.findByPk(id, {
    attributes: ["id", "judul", "isi", "tanggal_dibuat"],
  });
};

const updateById = async (id, noteData) => {
  return await NoteSchema.update(noteData, {
    where: {
      id: id,
    },
  });
};

const deleteById = async (id) => {
  return await NoteSchema.destroy({
    where: {
      id: id,
    },
  });
};

module.exports = {
  findAll,
  create,
  findById,
  updateById,
  deleteById,
};