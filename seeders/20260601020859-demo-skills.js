'use strict';
module.exports = {
  async up (queryInterface) {
    await queryInterface.bulkInsert('Skills', [
      { nama: 'HTML & CSS', kategori:'Fronted', level: 'Mahir',
        icon: '💻', deskripsi: 'Membuat tampilan website modern.',
        createdAt: new Date(), updatedAt: new Date() 
      },
      { nama: 'JavaScript', kategori:'Frontend', level: 'Menengah',
        icon: '⚡', deskripsi: 'Logika dan Interaksi web.',
        createdAt: new Date(), updatedAt: new Date()
      },
      { nama: 'React.js', kategori: 'Frontend', level:'Menengah',
        icon: '⚛️', deskripsi: 'Single Page Application.',
        createdAt: new Date(), updatedAt: new Date()
      },
      { nama: 'Express.js', kategori: 'Backend', level: 'Pemula',
        icon: '🚀', deskripsi: 'REST API Development.',
        createdAt: new Date(), updatedAt: new Date()
      },
      { nama: 'Sequelize', kategori: 'Backend', level: 'Pemula',
        icon: '🔗', deskripsi: 'ORM untuk mengelola database MySQL.',
        createdAt: new Date(), updatedAt: new Date()
      },
      { nama: 'MySQL', kategori: 'Database', level: 'Pemula',
        icon: '🗄️', deskripsi: 'Manajemen database relasional.',
        createdAt: new Date(), updatedAt: new Date()
      },
    ], {});
  },

  async down (queryInterface) {
    await queryInterface.bulkDelete('Skils', null, {});
  }
};
