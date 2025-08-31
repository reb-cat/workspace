import { cn } from '@/lib/utils'

interface MathRendererProps {
  content: string
  className?: string
}

export function MathRenderer({ content, className }: MathRendererProps) {
  // Convert common math notation to HTML entities and styled elements
  const renderMath = (text: string) => {
    return text
      // Superscripts (x^2 -> x²)
      .replace(/\^2/g, '²')
      .replace(/\^3/g, '³')
      .replace(/\^(\d+)/g, '<sup>$1</sup>')
      
      // Square roots
      .replace(/sqrt\(([^)]+)\)/g, '√($1)')
      
      // Fractions (simple cases)
      .replace(/(\d+)\/(\d+)/g, '<span class="inline-flex flex-col items-center text-sm"><span>$1</span><span class="border-t border-gray-400 px-1">$2</span></span>')
      
      // Mathematical symbols
      .replace(/\*/g, '×')
      .replace(/\//g, '÷')
      .replace(/<=/g, '≤')
      .replace(/>=/g, '≥')
      .replace(/!=/g, '≠')
      .replace(/\+\-/g, '±')
      
      // Variables in italics
      .replace(/\b([a-z])\b/g, '<em>$1</em>')
  }

  return (
    <div 
      className={cn("font-mono text-lg leading-relaxed", className)}
      dangerouslySetInnerHTML={{ __html: renderMath(content) }}
    />
  )
}