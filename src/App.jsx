import { useState } from 'react'
import { Package, Scale, X, Copy, Check, RotateCcw } from 'lucide-react'

function App() {
  const [altura, setAltura] = useState('')
  const [largura, setLargura] = useState('')
  const [comprimento, setComprimento] = useState('')
  const [copied, setCopied] = useState(false)

  const calcularVolume = () => {
    const h = parseFloat(altura) || 0
    const w = parseFloat(largura) || 0
    const l = parseFloat(comprimento) || 0
    return h * w * l
  }

  const calcularPesoCubado = (volume) => {
    return volume * 300
  }

  const volume = calcularVolume()
  const pesoCubado = calcularPesoCubado(volume)

  const handleInputChange = (setter, value) => {
    // Allow only positive numbers and decimal point
    const regex = /^[0-9]*\.?[0-9]*$/
    if (value === '' || regex.test(value)) {
      setter(value)
    }
  }

  const limparCampos = () => {
    setAltura('')
    setLargura('')
    setComprimento('')
  }

  const copiarResultado = () => {
    const resultado = `📦 Metros Cúbicos: ${volume.toFixed(2).replace('.', ',')} m³\n⚖️ Peso Cubado: ${pesoCubado.toFixed(0)} kg`
    navigator.clipboard.writeText(resultado)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const formatarNumero = (num) => {
    return num.toFixed(2).replace('.', ',')
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-hmb-800 text-shadow mb-2">
            Calculadora de Cubagem
          </h1>
          <p className="text-hmb-600 text-lg">
            Calcule o peso cubado da sua carga
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-6">
          {/* Input Fields */}
          <div className="space-y-6">
            {/* Altura */}
            <div className="group">
              <label className="block text-sm font-semibold text-hmb-700 mb-2">
                Altura (m)
              </label>
              <div className="relative">
                <input
                  type="text"
                  inputMode="decimal"
                  value={altura}
                  onChange={(e) => handleInputChange(setAltura, e.target.value)}
                  placeholder="0,00"
                  className="w-full px-4 py-3 border-2 border-hmb-200 rounded-xl focus:border-hmb-500 focus:ring-4 focus:ring-hmb-100 transition-all duration-200 text-lg font-medium text-hmb-800 placeholder-hmb-300 outline-none"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-hmb-400 font-medium">
                  m
                </span>
              </div>
            </div>

            {/* Largura */}
            <div className="group">
              <label className="block text-sm font-semibold text-hmb-700 mb-2">
                Largura (m)
              </label>
              <div className="relative">
                <input
                  type="text"
                  inputMode="decimal"
                  value={largura}
                  onChange={(e) => handleInputChange(setLargura, e.target.value)}
                  placeholder="0,00"
                  className="w-full px-4 py-3 border-2 border-hmb-200 rounded-xl focus:border-hmb-500 focus:ring-4 focus:ring-hmb-100 transition-all duration-200 text-lg font-medium text-hmb-800 placeholder-hmb-300 outline-none"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-hmb-400 font-medium">
                  m
                </span>
              </div>
            </div>

            {/* Comprimento */}
            <div className="group">
              <label className="block text-sm font-semibold text-hmb-700 mb-2">
                Comprimento (m)
              </label>
              <div className="relative">
                <input
                  type="text"
                  inputMode="decimal"
                  value={comprimento}
                  onChange={(e) => handleInputChange(setComprimento, e.target.value)}
                  placeholder="0,00"
                  className="w-full px-4 py-3 border-2 border-hmb-200 rounded-xl focus:border-hmb-500 focus:ring-4 focus:ring-hmb-100 transition-all duration-200 text-lg font-medium text-hmb-800 placeholder-hmb-300 outline-none"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-hmb-400 font-medium">
                  m
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-8">
            <button
              onClick={limparCampos}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-hmb-100 hover:bg-hmb-200 text-hmb-700 font-semibold rounded-xl transition-all duration-200 active:scale-95"
            >
              <RotateCcw size={20} />
              Limpar
            </button>
            <button
              onClick={copiarResultado}
              disabled={!altura && !largura && !comprimento}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-hmb-600 hover:bg-hmb-700 disabled:bg-hmb-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-200 active:scale-95 shadow-lg shadow-hmb-200"
            >
              {copied ? (
                <>
                  <Check size={20} />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy size={20} />
                  Copiar
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Card */}
        <div className="bg-gradient-to-br from-hmb-600 to-hmb-700 rounded-2xl shadow-xl p-6 sm:p-8 text-white">
          <h2 className="text-xl font-bold mb-6 text-center">Resultado</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Metros Cúbicos */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
              <div className="flex items-center gap-3 mb-3">
                <Package size={24} className="text-hmb-200" />
                <span className="text-hmb-100 font-medium">Metros Cúbicos</span>
              </div>
              <p className="text-3xl sm:text-4xl font-bold">
                {formatarNumero(volume)}
              </p>
              <p className="text-hmb-200 text-sm mt-1">m³</p>
            </div>

            {/* Peso Cubado */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
              <div className="flex items-center gap-3 mb-3">
                <Scale size={24} className="text-hmb-200" />
                <span className="text-hmb-100 font-medium">Peso Cubado</span>
              </div>
              <p className="text-3xl sm:text-4xl font-bold">
                {pesoCubado.toFixed(0)}
              </p>
              <p className="text-hmb-200 text-sm mt-1">kg</p>
            </div>
          </div>

          {/* Formula Info */}
          <div className="mt-6 pt-4 border-t border-white/20 text-center text-hmb-200 text-sm">
            <p>Fator de cubagem: 300 kg/m³</p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-hmb-400 text-sm">
          <p>HMB Track © 2024</p>
        </div>
      </div>
    </div>
  )
}

export default App
