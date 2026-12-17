/** Error con una clave de i18n en lugar de un texto fijo. */
export class FileReadError extends Error {
  readonly key: string
  constructor(key: string) {
    super(key)
    this.key = key
  }
}

/** Extrae el texto de un CV en PDF, DOCX o TXT, todo dentro del navegador. */
export async function extractTextFromFile(file: File): Promise<string> {
  const name = file.name.toLowerCase()

  if (name.endsWith('.pdf')) return readPdf(file)
  if (name.endsWith('.docx')) return readDocx(file)
  if (name.endsWith('.txt') || name.endsWith('.md')) return file.text()

  throw new FileReadError('input.errors.unsupported')
}

async function readPdf(file: File): Promise<string> {
  // Se cargan solo cuando hacen falta, para que la app arranque rápido.
  const pdfjs = await import('pdfjs-dist')
  const workerUrl = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl

  const pdf = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise
  const pages: string[] = []
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)
    const content = await page.getTextContent()
    let text = ''
    for (const item of content.items) {
      if ('str' in item) text += item.str + (item.hasEOL ? '\n' : ' ')
    }
    pages.push(text)
  }
  const result = pages.join('\n').replace(/[ \t]+/g, ' ').trim()
  if (!result) throw new FileReadError('input.errors.scannedPdf')
  return result
}

async function readDocx(file: File): Promise<string> {
  const mammoth = (await import('mammoth/mammoth.browser.min.js')).default
  const { value } = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() })
  return value.trim()
}
