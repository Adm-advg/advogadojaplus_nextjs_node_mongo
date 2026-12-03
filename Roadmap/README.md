# Roadmap — Central de Desenvolvimento

Pasta independente, sem Next.js, npm ou vínculo operacional com Front/Back/Mock/Projeto 11. Coloque `Roadmap/` ao lado das outras aplicações. Abra `index.html` pelo Live Server do VS Code (porta sugerida 5500). Alternativa: na pasta Roadmap, `python -m http.server 5500 --bind 127.0.0.1`.

`documento.json` contém a estrutura e os dados iniciais. O motor conserva alterações no localStorage por origem. Se já houver dados salvos, eles prevalecem sobre o arquivo inicial: exporte o projeto atual antes de importar o JSON atualizado. Para preservar edições particulares, incorpore somente o novo registro DS-HEADER-001 e o item base-header-pattern ao JSON exportado antes de reimportar. Não limpe o armazenamento sem backup. O Live Server não grava automaticamente no arquivo físico; exporte o projeto completo e salve como documento.json para persistir no repositório.

A referência visual dos headers está em `referencias/AdvogadoJa_Padrao_Headers.html`. Abra separadamente pelo Live Server. Apenas dados e documentação foram alterados; HTML, CSS e motor originais preservados. Nenhuma aplicação comercial foi modificada.

Fase 04: online, abrir diretamente a visualização autorizada; Modo edição usa Supabase e grava com revisão. O JSON remoto existente prevalece; mesclar as novas decisões, não reinicializar.
