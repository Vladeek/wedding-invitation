# Настройка RSVP формы

Форма RSVP отправляет данные на указанный endpoint. Вы можете использовать Google Apps Script для сохранения ответов гостей в Google Таблицу.

## Шаг 1: Создайте Google Таблицу

1. Создайте новую Google Таблицу
2. Назовите первый лист "RSVP Responses"
3. Добавьте заголовки в первую строку:
   - A1: `Timestamp`
   - B1: `Name`
   - C1: `Attending`
   - D1: `Plus One`
   - E1: `Plus One Name`
   - F1: `Children`
   - G1: `Dietary`
   - H1: `Transport`
   - I1: `Accommodation`
   - J1: `Comments`

## Шаг 2: Создайте Google Apps Script

1. В Google Таблице откройте **Расширения → Apps Script**
2. Удалите весь существующий код
3. Вставьте следующий код:

```javascript
function doPost(e) {
  try {
    // Получаем активную таблицу
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('RSVP Responses');
    
    // Парсим JSON из запроса
    const data = JSON.parse(e.postData.contents);
    
    // Добавляем новую строку с данными
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name || '',
      data.attending || '',
      data.plusOne ? 'Yes' : 'No',
      data.plusOneName || '',
      data.children || '',
      data.dietary || '',
      data.transport || '',
      data.accommodation || '',
      data.comments || '',
    ]);
    
    // Возвращаем успешный ответ
    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Возвращаем ошибку
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Нажмите **Сохранить** (иконка дискеты)
5. Дайте проекту имя, например "Wedding RSVP Handler"

## Шаг 3: Разверните как веб-приложение

1. Нажмите **Развернуть → Новое развертывание**
2. Нажмите на иконку шестеренки рядом с "Выберите тип" и выберите **Веб-приложение**
3. Заполните поля:
   - **Описание**: "Wedding RSVP Form Handler" (или любое описание)
   - **Запуск от имени**: Выберите **Меня** (ваш аккаунт)
   - **У кого есть доступ**: Выберите **Любой пользователь** (чтобы форма была доступна всем)
4. Нажмите **Развернуть**
5. **ВАЖНО**: При первом развертывании нужно будет дать разрешения:
   - Нажмите **Авторизовать доступ**
   - Выберите ваш Google аккаунт
   - Нажмите **Дополнительно** (если появится предупреждение)
   - Нажмите **Перейти к проекту "Wedding RSVP Handler"** (небезопасно)
   - Нажмите **Разрешить**
6. **Скопируйте URL веб-приложения** — он будет выглядеть так:
   ```
   https://script.google.com/macros/s/XXXXXXXXXX/exec
   ```

## Шаг 4: Настройте переменную окружения

1. В корне проекта `/workspace/wedding-invitation/` создайте файл `.env.local`:

```bash
NEXT_PUBLIC_RSVP_ENDPOINT=https://script.google.com/macros/s/XXXXXXXXXX/exec
```

2. Замените `XXXXXXXXXX` на ваш реальный URL из шага 3
3. **НЕ КОММИТЬТЕ** файл `.env.local` в git (он уже в `.gitignore`)

## Шаг 5: Перезапустите сервер разработки

```bash
npm run dev
```

Теперь форма RSVP будет отправлять данные в вашу Google Таблицу!

---

## Альтернативные решения

Если вы не хотите использовать Google Apps Script, вы можете:

1. **Vercel Forms** (если деплоите на Vercel)
2. **Netlify Forms** (если деплоите на Netlify)
3. **Собственный backend** (Node.js, Python, PHP и т.д.)
4. **Сервисы форм** (Typeform, Google Forms embedding, Jotform и т.д.)

Просто укажите нужный endpoint в переменной окружения `NEXT_PUBLIC_RSVP_ENDPOINT`.

---

## Просмотр ответов

Все ответы гостей будут автоматически добавляться в вашу Google Таблицу. Вы можете:

- Сортировать и фильтровать данные
- Экспортировать в Excel / CSV
- Создавать сводные таблицы и графики
- Настроить уведомления по email при новых ответах (через Google Apps Script триггеры)
