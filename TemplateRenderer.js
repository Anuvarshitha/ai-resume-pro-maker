export default function TemplateRenderer({ resumeText = '', template = 'clean' }) {
  const paragraphs = resumeText.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean)
  const lines = resumeText.split('\n').map(l => l.trim()).filter(Boolean)
  const name = lines[0] || 'Your Name'
  const contact = lines[1] || ''
  const summary = paragraphs[0] || ''
  const body = paragraphs.slice(1).join('\n\n') || resumeText

  if (template === 'modern') {
    return (
      <div className="p-6 text-gray-800 bg-white" style={{ fontFamily: 'Inter, ui-sans-serif' }}>
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <h1 className="text-3xl font-extrabold text-slate-900">{name}</h1>
            <div className="mt-1 text-sm text-gray-500">{contact}</div>
            {summary && <p className="mt-4 text-sm text-gray-700">{summary}</p>}
            <div className="mt-4 text-sm whitespace-pre-wrap text-gray-700">{body}</div>
          </div>
          <div className="w-36 bg-slate-50 p-3 rounded">
            <div className="text-xs font-semibold text-slate-600">AI Resume Pro</div>
            <div className="mt-3 text-xs text-slate-500">Templates • ATS</div>
          </div>
        </div>
      </div>
    )
  }

  if (template === 'professional') {
    return (
      <div className="p-6 bg-white text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{name}</h1>
            <div className="text-sm text-gray-600">{contact}</div>
          </div>
          <div className="text-sm text-gray-500">Professional</div>
        </div>

        {summary && <div className="mt-4 text-sm text-gray-700 border-l-2 border-gray-200 pl-3">{summary}</div>}

        <div className="mt-4 space-y-4 text-sm">
          {body.split(/\n\n/).map((sec, i) => (
            <div key={i}>
              <h3 className="font-semibold text-gray-800">{sec.split('\n')[0]}</h3>
              <div className="text-gray-700 whitespace-pre-wrap text-sm">{sec.split('\n').slice(1).join('\n')}</div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // clean/default template
  return (
    <div className="p-6 text-gray-900 bg-white" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
      <h1 className="text-2xl font-bold mb-1">{name}</h1>
      <div className="text-sm text-gray-600 mb-3">{contact}</div>
      {summary && <div className="mb-3 text-sm text-gray-700">{summary}</div>}
      <div className="border-t pt-3 text-sm whitespace-pre-wrap text-gray-800">{body}</div>
    </div>
  )
}
