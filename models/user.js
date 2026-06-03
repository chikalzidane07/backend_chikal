'use strict';
const {
  Model
} = require('sequelize');
const bcrypt = require('bcryptjs');

module.exports = (sequelize, DataTypes) => {
  class user extends Model {
    
    static associate(models) { }
      // method untuk membandingkan password input dengan hash di DB
    async comparePassword(inputPassword) {
      return bcrypt.compare(inputPassword, this.password);
    }

  }
  user.init({
    nama:{type: DataTypes.STRING(100),allowNull:false,
      validate:{notEmpty: {msg: 'Nama tidak boleh kosong'}}},
    email:{type: DataTypes.STRING(255), allowNull: false,unique:true,
      validate:{isEmail: {msg: 'Format email tidak valid'}}},
    password:{type: DataTypes.STRING(255), allowNull:false,
      validate:{len:{args: [6,255],msg:'Password minimal 6 karakter'}}},
    role:{type: DataTypes.ENUM('admin','user',),allowNull:false,
      defaultVlue: 'user'
    },  
  }, {
    sequelize,
    modelName: 'user',
    hooks: {
      //Otomatis hash password sebelum data baru disimpan
      beforeCreate: async (user) => {
        if (user.password){
          const salt = await bcrypt.genSalt(10);
          user.password = await bcrypt.hash(user.password, salt);
        }
      },
      //Hash ulang hanya jika field password berubah
      beforeUpdate: async (user) => {
        if (user.changed('password')) {
          const salt = await bcrypt.genSalt(10);
          user.password =await bcrypt.hash(user.password, salt);
        }
      },
    },
  });
  return user;
};