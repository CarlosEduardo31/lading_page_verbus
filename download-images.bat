@echo off
chcp 65001 >nul
echo.
echo 🚀 Iniciando download das imagens do Instituto Verbus...
echo.

REM Criar diretórios se não existirem
if not exist "public\images\hero" mkdir "public\images\hero"
if not exist "public\images\home" mkdir "public\images\home"
if not exist "public\images\palestras" mkdir "public\images\palestras"
if not exist "public\images\cursos" mkdir "public\images\cursos"
if not exist "public\images\workshops" mkdir "public\images\workshops"

set total=13
set current=0

echo ════════════════════════════════
echo 📁 Hero Slides (Página Inicial)
echo ════════════════════════════════
echo.

set /a current+=1
echo [%current%/%total%] Slide 1 - Programas Educacionais
curl -L -o "public\images\hero\slide-1-programas-educacionais.jpg" "https://images.unsplash.com/photo-1758270704534-fd9715bffc0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920" --silent --show-error
if %ERRORLEVEL% EQU 0 (echo     ✅ Sucesso!) else (echo     ❌ Erro)
echo.

set /a current+=1
echo [%current%/%total%] Slide 2 - Cursos e Palestras
curl -L -o "public\images\hero\slide-2-cursos-palestras.jpg" "https://images.unsplash.com/photo-1758270704384-9df36d94a29d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920" --silent --show-error
if %ERRORLEVEL% EQU 0 (echo     ✅ Sucesso!) else (echo     ❌ Erro)
echo.

set /a current+=1
echo [%current%/%total%] Slide 3 - Segurança Pública
curl -L -o "public\images\hero\slide-3-seguranca-publica.jpg" "https://images.unsplash.com/photo-1724977490800-7bf332e6f256?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920" --silent --show-error
if %ERRORLEVEL% EQU 0 (echo     ✅ Sucesso!) else (echo     ❌ Erro)
echo.

echo ════════════════════════════════
echo 🏠 Página Home
echo ════════════════════════════════
echo.

set /a current+=1
echo [%current%/%total%] Instituto Verbus - Equipe
curl -L -o "public\images\home\instituto-verbus-equipe.jpg" "https://institutoverbus.com.br/wp-content/uploads/2020/06/three-students-working-flatlay.jpg" --silent --show-error
if %ERRORLEVEL% EQU 0 (echo     ✅ Sucesso!) else (echo     ❌ Erro)
echo.

echo ════════════════════════════════
echo 🎤 Palestras
echo ════════════════════════════════
echo.

set /a current+=1
echo [%current%/%total%] Palestra - Educadores Inspirados
curl -L -o "public\images\palestras\educadores-inspirados.png" "https://institutoverbus.com.br/wp-content/uploads/2020/06/professores-inspiradores-2.png" --silent --show-error
if %ERRORLEVEL% EQU 0 (echo     ✅ Sucesso!) else (echo     ❌ Erro)
echo.

set /a current+=1
echo [%current%/%total%] Palestra - Competências Essenciais
curl -L -o "public\images\palestras\competencias-essenciais.png" "https://institutoverbus.com.br/wp-content/uploads/2020/06/professores-inspiradores.png" --silent --show-error
if %ERRORLEVEL% EQU 0 (echo     ✅ Sucesso!) else (echo     ❌ Erro)
echo.

set /a current+=1
echo [%current%/%total%] Palestra - Gestão Educacional
curl -L -o "public\images\palestras\gestao-educacional.png" "https://institutoverbus.com.br/wp-content/uploads/2020/06/gestor-educacional.png" --silent --show-error
if %ERRORLEVEL% EQU 0 (echo     ✅ Sucesso!) else (echo     ❌ Erro)
echo.

set /a current+=1
echo [%current%/%total%] Palestra - Excelência no Atendimento
curl -L -o "public\images\palestras\excelencia-atendimento.jpg" "https://institutoverbus.com.br/wp-content/uploads/2020/06/excelencia-no-atendimento.jpg" --silent --show-error
if %ERRORLEVEL% EQU 0 (echo     ✅ Sucesso!) else (echo     ❌ Erro)
echo.

set /a current+=1
echo [%current%/%total%] Palestra - Segurança Pública
curl -L -o "public\images\palestras\seguranca-publica.jpg" "https://images.unsplash.com/photo-1724977490800-7bf332e6f256?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920" --silent --show-error
if %ERRORLEVEL% EQU 0 (echo     ✅ Sucesso!) else (echo     ❌ Erro)
echo.

set /a current+=1
echo [%current%/%total%] Palestra - Comunicação Não Violenta
curl -L -o "public\images\palestras\comunicacao-nao-violenta.jpg" "https://drive.google.com/thumbnail?id=1hxjUUpCJY7zJ0mc9ShzAJcthlkV-GDBJ&sz=w2000" --silent --show-error
if %ERRORLEVEL% EQU 0 (echo     ✅ Sucesso!) else (echo     ❌ Erro)
echo.

echo ════════════════════════════════
echo 📚 Cursos
echo ════════════════════════════════
echo.

set /a current+=1
echo [%current%/%total%] Curso - Atendimento e Vendas
curl -L -o "public\images\cursos\atendimento-vendas.jpg" "https://images.unsplash.com/photo-1758270705087-76e81a5117bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920" --silent --show-error
if %ERRORLEVEL% EQU 0 (echo     ✅ Sucesso!) else (echo     ❌ Erro)
echo.

echo ════════════════════════════════
echo 🎯 Workshops
echo ════════════════════════════════
echo.

set /a current+=1
echo [%current%/%total%] Workshop - Modelo Mágico
curl -L -o "public\images\workshops\modelo-magico.jpg" "https://images.unsplash.com/photo-1768796370577-c6e8b708b980?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920" --silent --show-error
if %ERRORLEVEL% EQU 0 (echo     ✅ Sucesso!) else (echo     ❌ Erro)
echo.

echo.
echo ════════════════════════════════
echo ✅ Download concluído!
echo ════════════════════════════════
echo.
echo 📊 Total: %total% imagens baixadas
echo 📁 Localização: public\images\
echo.
echo 🎯 Próximo passo:
echo    Avise o assistente que as imagens foram baixadas
echo    para que ele atualize os caminhos no código!
echo.
pause
