const letterCount = (text) => text.match(/\p{L}/gu)?.length ?? 0;

// Adın neden geçersiz olduğunu döndürür, geçerliyse boş metin. Aynı kurallar API'de InputRules.cs içindedir.
// rule: 'person' (eğitmen: yalnızca harf), 'fullName' (üye: ad ve soyad), verilmezse salon ve ders türü.
export function nameError(name, rule) {
  if (name.length < 2) return 'Ad boş olamaz; en az 2 karakter girin.';
  if (!rule) return letterCount(name) ? '' : 'Ad en az bir harf içermelidir.';

  if (!/^[\p{L}\p{M} .'’-]+$/u.test(name) || letterCount(name) < 2) {
    return 'Ad yalnızca harflerden oluşmalıdır; rakam veya simge kullanmayın.';
  }
  const words = name.split(' ');
  if (rule === 'fullName' && (words.length < 2 || letterCount(words[0]) < 2 || letterCount(words.at(-1)) < 2)) {
    return 'Ad ve soyadı birlikte yazın; örnek: Zeynep Arslan.';
  }
  return '';
}

// API'deki InputRules.Money ile aynı sınırlar.
export function moneyError(text, amount) {
  if (text.trim() === '' || !Number.isFinite(amount) || amount < 0) return '0 veya daha büyük bir tutar girin.';
  if (amount > 1_000_000) return 'Tutar en fazla 1.000.000 TL olabilir.';
  if (Math.round(amount * 100) / 100 !== amount) return 'Kuruş için en fazla iki basamak girin; örnek: 150,75.';
  return '';
}
