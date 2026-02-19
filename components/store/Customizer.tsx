'use client'

import { useState } from 'react'
// import { Label } from '@/components/ui/label' // We might need a label component or just use HTML
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

interface CustomizerProps {
    onUpdate: (data: { customText: string, corLinha: string }) => void
}

const colors = [
    { name: 'Dourado', value: '#C5A059' },
    { name: 'Prata', value: '#C0C0C0' },
    { name: 'Preto', value: '#000000' },
    { name: 'Marinho', value: '#000080' },
    { name: 'Bordô', value: '#800000' },
]

export function Customizer({ onUpdate }: CustomizerProps) {
    const [text, setText] = useState('')
    const [selectedColor, setSelectedColor] = useState(colors[0].name)

    const handleChange = (newText: string, newColor: string) => {
        setText(newText)
        setSelectedColor(newColor)
        onUpdate({ customText: newText, corLinha: newColor })
    }

    return (
        <div className="space-y-6 p-4 border rounded-lg bg-secondary/20">
            <h3 className="text-lg font-semibold text-primary">Personalizar</h3>

            <div className="space-y-2">
                <label className="text-sm font-medium">Monograma (Iniciais)</label>
                <Input
                    placeholder="Ex: ABC"
                    maxLength={3}
                    value={text}
                    onChange={(e) => handleChange(e.target.value.toUpperCase(), selectedColor)}
                    className="uppercase tracking-widest text-center text-xl"
                />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Cor da Linha</label>
                <div className="flex gap-3 flex-wrap">
                    {colors.map((color) => (
                        <button
                            key={color.name}
                            type="button"
                            onClick={() => handleChange(text, color.name)}
                            className={cn(
                                "w-8 h-8 rounded-full border-2 transition-all",
                                selectedColor === color.name ? "border-primary scale-110 ring-2 ring-primary/30" : "border-transparent opacity-70 hover:opacity-100"
                            )}
                            style={{ backgroundColor: color.value }}
                            title={color.name}
                        />
                    ))}
                </div>
                <p className="text-xs text-muted-foreground">Selecionado: {selectedColor}</p>
            </div>

            {/* Preview Area could go here */}
            {text && (
                <div className="mt-4 p-6 bg-white rounded shadow-inner text-center">
                    <p className="text-sm text-gray-400 mb-2">Prévia</p>
                    <div
                        className="text-4xl font-serif font-bold"
                        style={{ color: colors.find(c => c.name === selectedColor)?.value }}
                    >
                        {text}
                    </div>
                </div>
            )}
        </div>
    )
}
