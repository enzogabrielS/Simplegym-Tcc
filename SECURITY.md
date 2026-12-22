# Segurança

Não publique senhas, tokens, arquivos de configuração privada, dumps com usuários ou cookies em issues, pull requests e capturas de tela. Relate problemas de segurança pelo recurso privado **Report a vulnerability**, na aba Security do GitHub, quando disponível. Se estiver desabilitado, peça um canal privado sem divulgar o conteúdo sensível em público.

Ao encontrar uma credencial exposta, revogue ou troque a credencial no serviço de origem. Apagar um arquivo em um commit novo não remove seu conteúdo do histórico, de clones e de caches. A limpeza do histórico precisa ser coordenada com quem trabalha no repositório; ela não substitui a troca da credencial.

Para hospedar o aplicativo, siga o [guia de deploy](simplegym-suporte/DEPLOY.md): use HTTPS, uma versão do PHP com suporte, um usuário MySQL restrito ao banco do aplicativo e somente `simplegym/` como pasta pública. Configure as credenciais no servidor e mantenha backups privados fora da raiz pública.
