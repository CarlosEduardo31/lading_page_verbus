#!/bin/bash

# Script para baixar todas as imagens do site Instituto Verbus
# Criado automaticamente - Execute com: bash download-images.sh

echo "🚀 Iniciando download das imagens do Instituto Verbus..."
echo ""

# Criar diretórios se não existirem
mkdir -p public/images/{hero,home,palestras,cursos,workshops}

# Contador de progresso
total=13
current=0

# Função para mostrar progresso
download_with_progress() {
    local url=$1
    local output=$2
    local name=$3
    
    current=$((current + 1))
    echo "[$current/$total] Baixando: $name"
    
    curl -L -o "$output" "$url" --silent --show-error
    
    if [ $? -eq 0 ]; then
        echo "    ✅ Sucesso!"
    else
        echo "    ❌ Erro ao baixar"
    fi
    echo ""
}

echo "📁 Hero Slides (Página Inicial)"
echo "================================"

download_with_progress \
    "https://images.unsplash.com/photo-1758270704534-fd9715bffc0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920" \
    "public/images/hero/slide-1-programas-educacionais.jpg" \
    "Slide 1 - Programas Educacionais"

download_with_progress \
    "https://images.unsplash.com/photo-1758270704384-9df36d94a29d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920" \
    "public/images/hero/slide-2-cursos-palestras.jpg" \
    "Slide 2 - Cursos e Palestras"

download_with_progress \
    "https://images.unsplash.com/photo-1724977490800-7bf332e6f256?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920" \
    "public/images/hero/slide-3-seguranca-publica.jpg" \
    "Slide 3 - Segurança Pública"

echo "🏠 Página Home"
echo "================================"

download_with_progress \
    "https://institutoverbus.com.br/wp-content/uploads/2020/06/three-students-working-flatlay.jpg" \
    "public/images/home/instituto-verbus-equipe.jpg" \
    "Instituto Verbus - Equipe"

echo "🎤 Palestras"
echo "================================"

download_with_progress \
    "https://institutoverbus.com.br/wp-content/uploads/2020/06/professores-inspiradores-2.png" \
    "public/images/palestras/educadores-inspirados.png" \
    "Palestra - Educadores Inspirados"

download_with_progress \
    "https://institutoverbus.com.br/wp-content/uploads/2020/06/professores-inspiradores.png" \
    "public/images/palestras/competencias-essenciais.png" \
    "Palestra - Competências Essenciais"

download_with_progress \
    "https://institutoverbus.com.br/wp-content/uploads/2020/06/gestor-educacional.png" \
    "public/images/palestras/gestao-educacional.png" \
    "Palestra - Gestão Educacional"

download_with_progress \
    "https://institutoverbus.com.br/wp-content/uploads/2020/06/excelencia-no-atendimento.jpg" \
    "public/images/palestras/excelencia-atendimento.jpg" \
    "Palestra - Excelência no Atendimento"

download_with_progress \
    "https://images.unsplash.com/photo-1724977490800-7bf332e6f256?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920" \
    "public/images/palestras/seguranca-publica.jpg" \
    "Palestra - Segurança Pública"

download_with_progress \
    "https://drive.google.com/thumbnail?id=1hxjUUpCJY7zJ0mc9ShzAJcthlkV-GDBJ&sz=w2000" \
    "public/images/palestras/comunicacao-nao-violenta.jpg" \
    "Palestra - Comunicação Não Violenta"

echo "📚 Cursos"
echo "================================"

download_with_progress \
    "https://images.unsplash.com/photo-1758270705087-76e81a5117bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920" \
    "public/images/cursos/atendimento-vendas.jpg" \
    "Curso - Atendimento e Vendas"

echo "🎯 Workshops"
echo "================================"

download_with_progress \
    "https://images.unsplash.com/photo-1768796370577-c6e8b708b980?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920" \
    "public/images/workshops/modelo-magico.jpg" \
    "Workshop - Modelo Mágico"

echo ""
echo "════════════════════════════════"
echo "✅ Download concluído!"
echo "════════════════════════════════"
echo ""
echo "📊 Total: $total imagens baixadas"
echo "📁 Localização: public/images/"
echo ""
echo "🎯 Próximo passo:"
echo "   Avise o assistente que as imagens foram baixadas"
echo "   para que ele atualize os caminhos no código!"
echo ""
