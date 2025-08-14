module.exports = (sequelize, dataTypes) => {
  const store = sequelize.define(
    'Store',
    {
      name: { type: dataTypes.STRING, allowNull: false },
      email: { type: dataTypes.STRING, allowNull: false, unique: true },
      contact: { type: dataTypes.STRING },
      address: { type: dataTypes.STRING },
      bio: { type: dataTypes.TEXT },
    },
    { timestamps: true }
  );
  return store;
};
