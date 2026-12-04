// โหลดข้อมูลอุปกรณ์จาก public/data.json
// CP3: เปิด DevTools แท็บ Network แล้วหา request ของไฟล์นี้
const response = await fetch('/data.json')
const items = await response.json()

document.querySelector('#summary').textContent = `มีอุปกรณ์ ${items.length} รายการ`

const equipmentList = document.querySelector('#equipment-list')

for (const item of items) {
  const row = document.createElement('li')
  const status = item.available ? 'ว่าง' : 'ถูกยืม'
  row.textContent = `${item.name} (${status})`
  equipmentList.append(row)
}
