import { useState } from 'react'

export default function Editor({ resumeText = '', onChange, onSuggest, onExport, template = 'clean', onTemplateChange }) {
  const [jobDesc, setJobDesc] = useState('')

  const handleSuggest = () => onSuggest && onSuggest({ resumeText, jobDesc })

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium">Target Job Description</label>
      <textarea className="w-full p-3 border rounded" rows={4} value={jobDesc} onChange={e=>setJobDesc(e.target.value)} />

      <div className="flex items-center gap-3">
        <label className="block text-sm font-medium">Template</label>
        <select value={template} onChange={e=>onTemplateChange && onTemplateChange(e.target.value)} className="p-2 border rounded">
          <option value="clean">Clean (Default)</option>
          <option value="modern">Modern</option>
          <option value="classic">Classic</option>
        </select>
      </div>

      <label className="block text-sm font-medium">Resume (plain text)</label>
      <textarea className="w-full p-3 border rounded" rows={10} value={resumeText} onChange={e=>{ onChange && onChange(e.target.value) }} />

      <div className="flex gap-2">
        <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={handleSuggest}>Suggest Bullets</button>
        <button className="px-4 py-2 bg-gray-700 text-white rounded" onClick={()=>onExport && onExport()}>Export PDF</button>
      </div>
    </div>
  )
}
