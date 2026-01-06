import { useState, useRef, useEffect } from 'react'
import Editor from '../components/Editor'
import Preview from '../components/Preview'
import { scoreResume } from '../utils/ats'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export default function Home() {
  const [resumeText, setResumeText] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [score, setScore] = useState(0)
  const [template, setTemplate] = useState('clean')
  const previewRef = useRef()

  const handleSuggest = async ({ resumeText, jobDesc }) => {
    const r = await fetch('/api/ai-bullets', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resumeText, jobDescription: jobDesc })
    })
    const data = await r.json()
    setSuggestions(data.suggestions || [])
  }

  const handleScore = (text, jd='') => {
    const result = scoreResume(text, jd)
    setScore(result.score)
    return result
  }

  const handleExport = async () => {
    // basic client-side snapshot to PDF (works for simple resumes)
    const el = document.getElementById('resume-preview')
    if (!el) return
    const canvas = await html2canvas(el, { scale: 2 })
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({ unit: 'px', format: [canvas.width, canvas.height] })
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height)
    pdf.save('resume.pdf')
  }

  useEffect(()=>{ if (resumeText) handleScore(resumeText) }, [resumeText])

  return (
    <div className="container grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <h1 className="text-2xl font-bold mb-4">AI Resume Pro Maker</h1>
        <Editor resumeText={resumeText} onChange={setResumeText} onSuggest={handleSuggest} onExport={handleExport} template={template} onTemplateChange={setTemplate} />

        {suggestions.length > 0 && (
          <div className="mt-4 p-3 bg-white border rounded">
            <h3 className="font-semibold">AI Suggestions</h3>
            <ul className="list-disc pl-5 mt-2">
              {suggestions.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
            <div className="mt-3 flex gap-2">
              <button className="px-3 py-1 bg-green-600 text-white rounded" onClick={()=>{ setResumeText(prev => prev + '\n\n' + suggestions.map(s=>'- '+s).join('\n')) }}>Add to Resume</button>
              <button className="px-3 py-1 bg-gray-200 rounded" onClick={()=>handleScore(resumeText)}>Score Resume</button>
            </div>
          </div>
        )}
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">Preview & Score</h2>
        <Preview resumeText={resumeText} score={score} template={template} />
      </div>
    </div>
  )
}
