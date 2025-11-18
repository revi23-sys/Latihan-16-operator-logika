//fungsi untuk mengecek kelulusan siswa
function cekkelulusan(){
 // ambil nilain dari elemen input
 let nilaiInput = Number (document.getElementById("nilai").Value);
 //ambil hadir dari elemen input
 //diubah menjadi tipe data number
 let hadirInput = Number(document.getElementById("hadir").Value)
 
 //membuat varibe untuk menyimpan hasil
 let hasil = "";
 // validasi input kosong
 if (!nilaiInput || !hadirInput) {
  hasil ="⚠️nilai dan kehadiran harus diisi"
  
  //menampilkan hasil ke elemen dengan id hasil
  document.getElementById("hasil").innerHTML=hasil
   return
 }
}
