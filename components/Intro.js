import { useState } from 'react'

export default function Intro() {
  const [rows, setRows] = useState([])
  const [finalText, setFinalText] = useState('')

  const addRow = () => {
    setRows([...rows, { name: '', code: '', state: '', location: '' }])
  }

  const updateRow = (index, field, value) => {
    const newRows = [...rows]
    newRows[index][field] = value
    setRows(newRows)
  }

  const generateResult = () => {
    let text = "📌 استلام العمليات 📌\n\n"
    rows.forEach(r => {
      text += `${r.name} ${r.code} (${r.state}) - (${r.location})\n`
    })
    setFinalText(text)
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">تحديث مركز العمليات للشرطة</h1>

      <div className="bg-gray-800 p-4 rounded-lg shadow">
        <h2 className="font-bold">النتيجة النهائية</h2>
        <textarea
          value={finalText}
          readOnly
          className="w-full h-32 bg-gray-900 p-2 rounded mt-2"
        />
        <button
          onClick={() => navigator.clipboard.writeText(finalText)}
          className="mt-2 bg-purple-600 px-3 py-1 rounded"
        >
          نسخ النتيجة
        </button>
      </div>

      <div className="bg-gray-800 p-4 rounded-lg shadow">
        {rows.map((row, index) => (
          <div key={index} className="grid grid-cols-4 gap-2 mb-2">
            <input
              type="text"
              placeholder="الاسم"
              value={row.name}
              onChange={(e) => updateRow(index, 'name', e.target.value)}
              className="p-2 rounded bg-gray-900"
            />
            <input
              type="text"
              placeholder="الكود"
              value={row.code}
              onChange={(e) => updateRow(index, 'code', e.target.value)}
              className="p-2 rounded bg-gray-900"
            />
            <input
              type="text"
              placeholder="الحالة"
              value={row.state}
              onChange={(e) => updateRow(index, 'state', e.target.value)}
              className="p-2 rounded bg-gray-900"
            />
            <input
              type="text"
              placeholder="الموقع"
              value={row.location}
              onChange={(e) => updateRow(index, 'location', e.target.value)}
              className="p-2 rounded bg-gray-900"
            />
          </div>
        ))}
        <button
          onClick={addRow}
          className="bg-purple-600 px-3 py-1 rounded mt-2"
        >
          إضافة سطر جديد
        </button>
      </div>

      <button
        onClick={generateResult}
        className="bg-green-600 px-3 py-2 rounded"
      >
        عرض النتيجة
      </button>
    </div>
  )
}
