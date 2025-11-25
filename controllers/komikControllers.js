module.exports = {
  getAll: (req, res) => {
    res.json({
      message: "Menampilkan semua komik"
    });
  },

  create: (req, res) => {
    const data = req.body;
    res.json({
      message: "Komik berhasil ditambahkan",
      data: data
    });
  }
};
