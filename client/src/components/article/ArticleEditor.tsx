import { Editor } from '@toast-ui/react-editor'
import '@toast-ui/editor/dist/toastui-editor.css'

interface ArticleEditorProps {
  content: string
  onChange: (content: string) => void
}

function ArticleEditor({ content, onChange }: ArticleEditorProps) {
  const handleChange = () => {
    onChange(content)
  }

  return (
    <Editor
      initialValue={content}
      onChange={handleChange}
      previewStyle="vertical"
      height="500px"
    />
  )
}

export default ArticleEditor