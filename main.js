//fungsi untuk mengecek kelulusan siswa
function cekkelulusan(){
 // ambil nilain dari elemen input
 let nilaiInput = Number (document.getElementById("nilai").value);
 //ambil hadir dari elemen input
 //diubah menjadi tipe data number
 let hadirInput = Number(document.getElementById("hadir").value)
 
 //membuat varibe untuk menyimpan hasil
 let hasil = "";
 // validasi input kosong
 if (!nilaiInput || !hadirInput) {
  hasil ="⚠️nilai dan kehadiran harus diisi"
  
  //menampilkan hasil ke elemen dengan id hasil
  document.getElementById("hasil").innerHTML=hasil
  document. getElementById("hasil").style.color="#F37E0E"
   return
 }
 //logika pengecekan kelulusan
 if(
 (nilaiInput >= 90 && hadirInput >= 95)||
 (nilaiInput>= 95 && hadirInput >= 80)||
 (nilaiInput >= 75 && hadirInput >= 98)
 ){
  //kelulusan dengan bonus
  hasil="🎉selamat,anda lulus dengan bonus!"
 } else if (nilaiInput>=80 && hadirInput>=85) {
  // kelulusan setandar
  hasil ="✅lulus."
  document.getElementById("hasil").style.color="#74F30E"
  
 } else {
    //tidak lukus.
    hasil="❌tadak lulus."
    document. getElementById("hasil").style.color="#c0392b"
 }
 
 // tampilkan hasil ke elemen dengan id hasil
 document.getElementById("hasil").innerHTML= hasil
}