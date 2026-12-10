import { API_URL } from '../api/client.js';

export default function AppFooter() {
    return(
        <footer className= "app-footer">
            Stüdyo yönetim paneli · Veri kaynağı: {API_URL}
        </footer>
    );
}
//Fonksiyonun adı büyük A ile başlar. return fonksiyon çalışırken reactın ekranına yerleştirileceği jsx'i verir.
//Export default başka bir dosyada bu fonksiyonu içeri almamıza izin verir.
//AppFooter bir CSS class adıdır. Tanımlı bir CSS kuralımız olmasa da footer metni görünür.
//Dosyanın adı AppFooter.jsx.txt olmamalıdır. Buradaki iki işi ayırıyoruz. Bir parçayı tanımlamak ve onu sayfanın içine yerleştirmek.
