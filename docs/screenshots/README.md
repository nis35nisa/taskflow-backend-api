# Postman test sonuçları

8 Aralık 2026 tarihinde yerel TaskFlow API (`http://localhost:3000`) üzerinde Ziyaattin Aydın tarafından gerçekleştirilen manuel testler. Görseller gerçek Postman yanıtlarından alınmıştır.

| Test | Endpoint | HTTP | Süre | Boyut |
| --- | --- | --- | ---: | ---: |
| [01-health-check](01-health-check.png) | `GET /api/health` | 200 OK | 15 ms | 254 B |
| [02-create-task](02-create-task.png) | `POST /api/tasks` | 201 Created | 14 ms | 524 B |
| [03-list-tasks](03-list-tasks.png) | `GET /api/tasks?page=1&limit=20` | 200 OK | 4 ms | 581 B |
| [04-filter-tasks](04-filter-tasks.png) | `GET /api/tasks?status=pending&priority=high&keyword=servis` | 200 OK | 4 ms | 581 B |
| [05-get-task](05-get-task.png) | `GET /api/tasks/:id` | 200 OK | 4 ms | 519 B |
| [06-update-task](06-update-task.png) | `PUT /api/tasks/:id` | 200 OK | 5 ms | 523 B |
| [07-delete-task](07-delete-task.png) | `DELETE /api/tasks/:id` | 200 OK | 5 ms | 551 B |

Bu testler temel başarılı API akışını kapsar. Negatif senaryolar, eşzamanlılık, güvenlik ve yük testleri bu çalışmanın kapsamında değildir.

## 01-health-check

![01-health-check](01-health-check.png)

## 02-create-task

![02-create-task](02-create-task.png)

## 03-list-tasks

![03-list-tasks](03-list-tasks.png)

## 04-filter-tasks

![04-filter-tasks](04-filter-tasks.png)

## 05-get-task

![05-get-task](05-get-task.png)

## 06-update-task

![06-update-task](06-update-task.png)

## 07-delete-task

![07-delete-task](07-delete-task.png)
