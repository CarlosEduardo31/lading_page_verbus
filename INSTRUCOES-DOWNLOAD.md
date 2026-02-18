# 🚀 Como Baixar as Imagens do Projeto

## ✅ Passo a Passo

### Para Linux/Mac/WSL:

1. **Abra o terminal na raiz do projeto**

2. **Dê permissão de execução ao script:**
   ```bash
   chmod +x download-images.sh
   ```

3. **Execute o script:**
   ```bash
   ./download-images.sh
   ```

4. **Aguarde o download** (vai baixar 13 imagens automaticamente)

5. **Avise o assistente** que terminou! 🎉

---

### Para Windows (PowerShell/CMD):

1. **Abra o Prompt de Comando ou PowerShell na raiz do projeto**

2. **Execute o script:**
   ```cmd
   download-images.bat
   ```

3. **Aguarde o download** (vai baixar 13 imagens automaticamente)

4. **Avise o assistente** que terminou! 🎉

---

## 📁 Estrutura Criada

Após executar o script, você terá:

```
public/
└── images/
    ├── hero/
    │   ├── slide-1-programas-educacionais.jpg
    │   ├── slide-2-cursos-palestras.jpg
    │   └── slide-3-seguranca-publica.jpg
    ├── home/
    │   └── instituto-verbus-equipe.jpg
    ├── palestras/
    │   ├── educadores-inspirados.png
    │   ├── competencias-essenciais.png
    │   ├── gestao-educacional.png
    │   ├── excelencia-atendimento.jpg
    │   ├── seguranca-publica.jpg
    │   └── comunicacao-nao-violenta.jpg
    ├── cursos/
    │   └── atendimento-vendas.jpg
    └── workshops/
        └── modelo-magico.jpg
```

---

## ⚠️ Requisitos

O script usa o comando `curl` para baixar as imagens.

- **Linux/Mac:** Já vem instalado por padrão
- **Windows:** Instale o curl ou use o Git Bash (que já inclui curl)

Se você não tiver o curl instalado, pode baixar as imagens manualmente seguindo o guia em `/GUIA-DOWNLOAD-IMAGENS.md`

---

## 🎯 Depois do Download

Quando as imagens estiverem baixadas:

1. ✅ Avise o assistente
2. ✅ Ele vai atualizar automaticamente todos os arquivos `.tsx`
3. ✅ Seu site estará 100% com imagens locais!

---

## 💡 Dica

As imagens serão baixadas em alta qualidade (1920px de largura) para garantir boa aparência em todas as telas! 📱💻🖥️
