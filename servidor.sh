#!/bin/bash
# Script para iniciar servidor HTTP local

echo "🚀 Iniciando servidor HTTP local..."
echo "📂 Servindo arquivos de: $(pwd)"
echo ""
echo "🌐 Acesse no navegador:"
echo "   http://localhost:8000"
echo ""
echo "⏹️  Para parar o servidor, pressione Ctrl+C"
echo ""

# Tenta usar Python 3 primeiro, depois Python 2
if command -v python3 &> /dev/null; then
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    python -m SimpleHTTPServer 8000
else
    echo "❌ Erro: Python não encontrado!"
    echo "   Instale Python ou use: open index.html"
    exit 1
fi

