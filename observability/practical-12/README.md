# Практична робота №12 — Prometheus та Grafana

Варіант 1: Prometheus збирає метрики з `node-exporter`, Grafana відображає dashboard 1860 (Node Exporter Full).

## 1. Запуск

Відкрийте CMD у цій папці та виконайте:

```cmd
docker compose up -d
docker compose ps
```

Docker автоматично завантажить образи. Сервіс `dashboard-loader` завантажить dashboard 1860, а Grafana автоматично налаштує Prometheus datasource та dashboard provisioning з файлів у папці `provisioning`.

## 2. Перевірка Prometheus

Відкрийте http://localhost:9090/targets і перевірте, що `node-exporter` має стан **UP**.

Можна також відкрити http://localhost:9100/metrics — це сирі метрики Node Exporter.

## 3. Перевірка Grafana

Відкрийте http://localhost:3000 та увійдіть:

- Username: `admin`
- Password: `admin` (якщо пароль раніше не змінювали).

Prometheus datasource уже має бути доданий автоматично з URL `http://prometheus:9090`. Dashboard 1860 буде доступний у папці **Monitoring**. Нічого вручну додавати чи імпортувати не потрібно.

Знайдіть панелі CPU та Memory. У Windows з Docker Desktop Node Exporter працює всередині Linux-контейнера/віртуального середовища Docker, тому показники можуть стосуватися цього середовища, а не безпосередньо фізичної Windows-системи.

## 4. Створення алерту

У Grafana відкрийте **Alerting → Alert rules → New alert rule**.

Створіть правило з такими параметрами:

- Rule name: `NodeExporterDown`
- Query (Prometheus): `up{job="node-exporter"}`
- Condition: результат нижче `1` (IS BELOW 1)
- Evaluation group/frequency: кожну 1 хвилину (якщо інтерфейс пропонує цей параметр).
- Збережіть правило.

## 5. Демонстрація Firing і відновлення

Спочатку переконайтесь, що target у Prometheus — UP.

Зупиніть Node Exporter:

```cmd
docker stop node-exporter
```

Зачекайте, поки Prometheus зафіксує недоступність, і перевірте **Alerting** у Grafana та **Status → Targets** у Prometheus. Алерт має перейти через Pending у Firing (точний час залежить від evaluation interval та pending period).

Поверніть контейнер:

```cmd
docker start node-exporter
```

Після наступних перевірок target знову стане UP, а алерт повернеться в Normal/Resolved.

## 6. Зупинка всього стеку

Після створення скриншотів:

```cmd
docker compose down
```

Ця команда не видаляє збережені дані Grafana. Щоб видалити також volumes, використовуйте `docker compose down -v` лише за потреби.

## Файли для звіту

- `docker-compose.yml`
- `prometheus.yml`
- `provisioning/datasources/prometheus.yml`
- `provisioning/dashboards/dashboards.yml`
- Скріншот Prometheus Targets зі станом UP.
- Скріншот dashboard 1860 з метриками.
- Скріншот налаштування alert rule.
- Скріншот Firing після `docker stop node-exporter`.
- Скріншот Normal/Resolved після `docker start node-exporter`.

## Пояснення: чому node-exporter:9100, а не localhost:9100?

Prometheus і Node Exporter працюють у різних контейнерах однієї Docker Compose мережі. У цій мережі Docker DNS дозволяє звертатися до сервісу за його ім'ям, тому Prometheus використовує `node-exporter:9100`. Адреса `localhost` усередині контейнера Prometheus означала б сам контейнер Prometheus, а не Node Exporter.
