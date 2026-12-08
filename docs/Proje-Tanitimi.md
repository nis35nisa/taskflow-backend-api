# TaskFlow — Proje Tanıtım Dokümanı

## Amaç

TaskFlow, bir yazılım ekibinin görevleri tek bir REST API üzerinden takip etmesini sağlayan küçük bir görev yönetim sistemidir. Proje; Node.js, Express.js, routing, middleware, CRUD ve JSON ile veri yönetimi becerilerini göstermek üzere hazırlanmıştır.

## Senaryo ve kapsam

Bir ekip görev oluşturur, görevi bir çalışana atar, öncelik belirler ve çalışma ilerledikçe görev durumunu günceller. API; görev oluşturma, listeleme, tek görevi görüntüleme, güncelleme ve silme işlemlerini sunar. Listeleme uçları ayrıca durum, öncelik ve çalışan filtresi; anahtar kelime araması; sayfalama ve sıralamayı destekler.

## Teknoloji ve tasarım

- **Node.js 18+ ve Express.js:** HTTP sunucusu, JSON istek ayrıştırma ve API yönlendirme.
- **Dosya tabanlı JSON deposu:** `data/tasks.json` uygulamalar arasında basit ve kalıcı veri saklama sağlar; ilk çalıştırmada yoksa otomatik oluşturulur.
- **Katmanlı düzen:** Rotalar HTTP uçlarını, servis katmanı görev kurallarını, depo katmanı dosya okuma/yazmayı yönetir.
- **Middleware:** Logger istek yöntemini, yolu, yanıt kodunu ve süreyi kaydeder. Doğrulama middleware'i istek alanlarını kontrol eder; hata middleware'i tutarlı HTTP hata yanıtı üretir.

## Görev kaydı

Her görevde sunucunun oluşturduğu UUID `id`, `title`, `description`, `priority`, `assignee`, `status`, `createdAt` ve `updatedAt` alanları bulunur. Öncelik `low`, `medium` veya `high`; durum `pending`, `in-progress` veya `completed` olabilir. Yeni görevlerin durumu varsayılan olarak `pending` olur.

## Uç özeti

| Yöntem | Yol | İşlem |
| --- | --- | --- |
| GET | `/api/health` | Sağlık kontrolü |
| POST | `/api/tasks` | Görev oluşturma |
| GET | `/api/tasks` | Listeleme, filtreleme, arama ve sayfalama |
| GET | `/api/tasks/:id` | Görev ayrıntısı |
| PUT | `/api/tasks/:id` | Güncelleme |
| DELETE | `/api/tasks/:id` | Silme |

## Çalıştırma

Node.js 18+ kurulduktan sonra proje klasöründe `npm install`, ardından `npm run dev` komutlarını çalıştırın. API varsayılan olarak `http://localhost:3000` adresindedir. İstek örnekleri ve uç akışı Postman koleksiyonunda yer alır.

## Kapsam sınırı

Bu eğitim sürümünde kimlik doğrulama, kullanıcı/çalışan kayıt sistemi ve veritabanı entegrasyonu bulunmaz. Atanan çalışan bir metin olarak tutulur. JSON dosyası basit yerel kullanım içindir; üretim ve çoklu süreç kullanımı için ilişkisel veya doküman tabanlı bir veritabanına geçilmelidir.
