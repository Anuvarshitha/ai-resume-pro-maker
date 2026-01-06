import ScoreVisualizer from './ScoreVisualizer'
import TemplateRenderer from './TemplateRenderer'

export default function Preview({ resumeText, score, template = 'clean' }) {
  return (
    <div className="p-4 bg-white border rounded shadow-sm">
      <div id="resume-preview" className="prose max-w-none">
        <TemplateRenderer resumeText={resumeText} template={template} />
      </div>

      <div className="mt-4">
        <ScoreVisualizer score={score} />
      </div>
    </div>
  )
}
