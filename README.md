# TaskFlow API

TaskFlow, ekip içindeki görevlerin oluşturulması, çalışanlara atanması ve durumlarının izlenmesi için hazırlanmış bir Node.js / Express REST API'sidir. Veriler JSON dosyasında saklanır; ayrı bir veritabanı sunucusu gerekmez.

## Gereksinimler

- Node.js 18 veya üzeri
- npm

## Kurulum ve çalıştırma

```bash
npm install
npm run dev
```

Üretim benzeri çalıştırma için `npm start` kullanın. Sunucu varsayılan olarak `http://localhost:3000` adresinde açılır. `PORT` ortam değişkeniyle portu değiştirebilirsiniz. İsteğe bağlı `DATA_FILE` ortam değişkeni JSON veri dosyasının konumunu belirler. Dosya yoksa uygulama ilk açılışta oluşturur.

## Veri modeli

| Alan | Tür | Açıklama |
| --- | --- | --- |
| `id` | string | Sunucu tarafından oluşturulan UUID |
| `title` | string | Görev başlığı, en fazla 120 karakter |
| `description` | string | Görev açıklaması, en fazla 2000 karakter |
| `priority` | string | `low`, `medium` veya `high` |
| `assignee` | string | Atanan çalışanın adı veya tanımlayıcısı |
| `status` | string | `pending`, `in-progress` veya `completed`; varsayılan `pending` |
| `createdAt` | string | ISO 8601 oluşturulma zamanı |
| `updatedAt` | string | ISO 8601 son güncelleme zamanı |

## API uçları

Tüm görev uçları `/api/tasks` altında sunulur. JSON isteklerinde `Content-Type: application/json` gönderin.

| Yöntem | Uç | Açıklama | Başarılı yanıt |
| --- | --- | --- | --- |
| GET | `/api/health` | Servis sağlık kontrolü | `200` |
| POST | `/api/tasks` | Görev oluştur | `201` |
| GET | `/api/tasks` | Görevleri listele | `200` |
| GET | `/api/tasks/:id` | Görev ayrıntısı | `200` |
| PUT | `/api/tasks/:id` | Görevi kısmi güncelle | `200` |
| DELETE | `/api/tasks/:id` | Görevi sil | `200` |

### Görev oluşturma örneği

```http
POST /api/tasks
Content-Type: application/json
```

```json
{
  "title": "Ödeme servisi API'sini hazırla",
  "description": "Görev yönetimi uçları için ödeme servisini incele.",
  "priority": "high",
  "assignee": "Musa"
}
```

Oluşturma yanıtı `{ "data": { ... } }` biçiminde döner. İstek alanları eksik veya geçersizse `400` ve `details` listesi; kayıt yoksa `404` döner. Beklenmeyen hatalarda yanıt `500` olur. Her istek yöntemi, yolu, durum kodu ve süresi konsola kaydedilir.

### İsteğe bağlı listeleme parametreleri

- Filtre: `status`, `priority`, `assignee`
- Arama: `keyword` (başlık ve açıklamada)
- Sayfalama: `page`, `limit` (varsayılan `1` ve `20`, en çok 100)
- Sıralama: `sortBy` (`createdAt`, `updatedAt`, `title`, `priority`, `status`) ve `order` (`asc` veya `desc`)

Örnek: `GET /api/tasks?status=pending&priority=high&page=1&limit=10&sortBy=createdAt&order=desc`.

## Postman

`postman/TaskFlow.postman_collection.json` koleksiyonunu Postman'e içe aktarın. Koleksiyon, sağlık kontrolü ile görev oluşturma, listeleme, detay, güncelleme ve silme isteklerini içerir. Oluşturulan görev kimliği sonraki isteklerde koleksiyon değişkeni olarak kullanılır.

## Postman test sonuçları

8 Aralık 2026 tarihinde yerel sunucuda gerçekleştirilen yedi manuel API testinin tamamında beklenen HTTP durum kodu alındı. Test ekran görüntüleri teknik destek çalışması sırasında alınmıştır.

| Test | HTTP yanıtı | Ekran görüntüsü |
| --- | --- | --- |
| Health Check | 200 OK | [Görüntü](docs/screenshots/01-health-check.png) |
| Create Task | 201 Created | [Görüntü](docs/screenshots/02-create-task.png) |
| List Tasks | 200 OK | [Görüntü](docs/screenshots/03-list-tasks.png) |
| Filter Tasks | 200 OK | [Görüntü](docs/screenshots/04-filter-tasks.png) |
| Get Task | 200 OK | [Görüntü](docs/screenshots/05-get-task.png) |
| Update Task | 200 OK | [Görüntü](docs/screenshots/06-update-task.png) |
| Delete Task | 200 OK | [Görüntü](docs/screenshots/07-delete-task.png) |

[Ayrıntılı test raporu ve tüm ekran görüntüleri](docs/screenshots/README.md).

Bu sonuçlar temel başarılı işlem senaryolarını kapsar; güvenlik, yük ve negatif senaryo testleri yapılmamıştır.

## Proje dosyaları

- `src/app.js`: Express uygulama kurulumu ve middleware sırası
- `src/server.js`: HTTP sunucusunun başlatılması
- `src/routes`: API rotaları
- `src/controllers`: İstek işleyicileri
- `src/services`: Görev iş kuralları ve JSON dosya saklama
- `src/middleware`: İstek loglama, doğrulama ve hata yanıtları
- `data/tasks.json`: Yerel görev verisi
- `docs/Proje-Tanitimi.md`: Kısa proje tanıtım dokümanı
- `postman/TaskFlow.postman_collection.json`: Postman istek koleksiyonu

> JSON dosya deposu eğitim ve tek süreçli kullanım içindir. Eşzamanlı çoklu sunucu veya üretim dağıtımı için veritabanı tercih edilmelidir.
