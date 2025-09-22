let produkToko = [
  { id: 1, nama: "Laptop", harga: 7000000, stok: 5 },
  { id: 2, nama: "Mouse", harga: 200000, stok: 10 },
  { id: 3, nama: "Keyboard", harga: 350000, stok: 7 },
];

function tampilkanProduk() {
  document.getElementById("produkSection").style.display = "block";
  renderTabel();
}

function tambahProduk() {
  const nama = document.getElementById("namaProduk").value.trim();
  const harga = parseInt(document.getElementById("hargaProduk").value);
  const stok = parseInt(document.getElementById("stokProduk").value);

  if (nama && !isNaN(harga) && !isNaN(stok)) {
    const idBaru = produkToko.length > 0 ? produkToko[produkToko.length - 1].id + 1 : 1;
    produkToko.push({ id: idBaru, nama, harga, stok });
    renderTabel();
    document.getElementById("namaProduk").value = "";
    document.getElementById("hargaProduk").value = "";
    document.getElementById("stokProduk").value = "";
  } else {
    alert("Isi semua data produk dengan benar.");
  }
}

function hapusProduk(id) {
  produkToko = produkToko.filter((p) => p.id !== id);
  renderTabel();
}

function renderTabel() {
  const tbody = document.getElementById("tabelProduk");
  tbody.innerHTML = "";
  produkToko.forEach((p) => {
    tbody.innerHTML += `
          <tr>
            <td>${p.id}</td>
            <td>${p.nama}</td>
            <td>Rp ${p.harga.toLocaleString()}</td>
            <td>${p.stok}</td>
            <td><button class="btn btn-danger btn-sm" onclick="hapusProduk(${p.id})">Hapus</button></td>
          </tr>
        `;
  });
  document.getElementById("totalProduk").innerText = produkToko.length;
}
