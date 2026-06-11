
function kareAl(sayi) 
{
    let sonuc = sayi * sayi;
    console.log(sayi + "'in karesi: " + sonuc);
    return sonuc;
}
kareAl(5);

function faktoriyel(sayi) 
{
    let carpim = 1;
    for (let i = 1; i <= sayi; i++) 
    {
        carpim *= i;
    }
    console.log(sayi + "! = " + carpim);
    return carpim;
}
faktoriyel(5);

function ciftMi(sayi) 
{
    let kontrol = sayi % 2 === 0;
    console.log(sayi + " çift sayıdır: " + kontrol);
    return kontrol;
}
ciftMi(4);

const toplama = (a, b) => a + b;
console.log("toplama(8, 12) →", toplama(8, 12));
const carpma = (a, b) => a * b;
console.log("carpma(6, 7) →", carpma(6, 7));
const buyuklukKontrol = (sayi1, sayi2) => sayi1 > sayi2 ? sayi1 : sayi2;
console.log("buyuklukKontrol(15, 8) →", buyuklukKontrol(15, 8));
const sayilar = [3, 7, 12, 5, 8, 21, 4, 9, 15, 6];
const ucKatıDizisi = sayilar.map(sayi => sayi * 3);
console.log("3.1 map() Çıktısı:", ucKatıDizisi);
const ondanBuyukler = sayilar.filter(sayi => sayi > 10);
console.log("3.2 filter() (>10) Çıktısı:", ondanBuyukler);
const tekSayilar = sayilar.filter(sayi => sayi % 2 !== 0);
console.log("3.3 filter() (Tek Sayılar) Çıktısı:", tekSayilar);
const toplam = sayilar.reduce((acc, curr) => acc + curr, 0);
console.log("4.1 Tüm sayıların toplamı:", toplam);
const enBuyuk = sayilar.reduce((max, curr) => curr > max ? curr : max, sayilar[0]);
console.log("4.2 En büyük sayı:", enBuyuk);
const enKucuk = sayilar.reduce((min, curr) => curr < min ? curr : min, sayilar[0]);
console.log("4.3 En küçük sayı:", enKucuk);
const kitap = 
{
    baslik: "Sefiller",
    yazar: "Victor Hugo",
    yil: 1862,
    sayfaSayisi: 1248
};

for (let ozellik in kitap) 
{
    console.log(ozellik + ": " + kitap[ozellik]);
}
const ogrenci = 
{
    ad: "Ayşe",
    soyad: "Demir",
    numara: 2021001234,
    dersler: ["Matematik", "Fizik", "Programlama"]
};
const ogrenciJSON = JSON.stringify(ogrenci);
console.log("JSON String:", ogrenciJSON);
const ogrenciObj = JSON.parse(ogrenciJSON);
console.log("Öğrenci Adı:", ogrenciObj.ad);

class Kitap 
{
    constructor(baslik, yazar, yil, fiyat) 
    {
        this.baslik = baslik;
        this.yazar = yazar;
        this.yil = yil;
        this.fiyat = fiyat;
    }

    bilgiVer() 
    {
        return "Başlık: " + this.baslik + ", Yazar: " + this.yazar + ", Yıl: " + this.yil;
    }

    fiyatGuncelle(yeniFiyat) 
    {
        this.fiyat = yeniFiyat;
    }

    indirimUygula(yuzde) 
    {
        this.fiyat = this.fiyat - (this.fiyat * yuzde / 100);
    }
}

const kitap1 = new Kitap("Suç ve Ceza", "Dostoyevski", 1866, 120);
const kitap2 = new Kitap("Yüzüklerin Efendisi", "J.R.R. Tolkien", 1954, 180);
const kitap3 = new Kitap("Hayvan Çiftliği", "George Orwell", 1945, 90);

console.log(kitap1.bilgiVer());
console.log(kitap2.bilgiVer());
console.log(kitap3.bilgiVer());
kitap1.indirimUygula(10);
kitap2.indirimUygula(10);
kitap3.indirimUygula(10);
console.log("Suç ve Ceza İndirimli Fiyat:", kitap1.fiyat, "TL");
console.log("Yüzüklerin Efendisi İndirimli Fiyat:", kitap2.fiyat, "TL");
console.log("Hayvan Çiftliği İndirimli Fiyat:", kitap3.fiyat, "TL");

for (let i = 1; i <= 5; i++) 
{
    let satir = "";
    for (let j = 1; j <= i; j++) 
    {
        satir += "* ";
    }
    console.log(satir.trim());
}

const numbers = [5, 12, 8, 23, 7, 31, 4, 19];
let sira = 0;

while (sira < numbers.length) 
{
    if (numbers[sira] > 20) 
    {
        console.log("20'den büyük ilk sayı: " + numbers[sira]);
        break;
    }
    sira++;
}
