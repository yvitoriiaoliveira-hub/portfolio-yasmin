#!/usr/bin/env bash
# Troca a versão do portfólio na VPS. Fica em /opt/portfolio/deploy.sh.
#
# Normalmente quem chama é o publicador da VPS (yv-publicador), com a imagem já montada aqui:
#   /opt/portfolio/deploy.sh --imagem-local portfolio-yasmin:novo
# Sem a opção, recebe a imagem Docker compactada pela entrada padrão (deploy/publicar-daqui.sh):
#   docker save portfolio-yasmin:latest | gzip | ssh ... /opt/portfolio/deploy.sh
#
# Guarda a versão em uso como "anterior" e volta para ela se a nova não responder.
set -euo pipefail
cd /opt/portfolio

imagem_local=""
if [ "${1:-}" = "--imagem-local" ]; then
  imagem_local="${2:?informe a imagem}"
  docker image inspect "$imagem_local" > /dev/null
fi

exec 9> .publicacao.lock
flock -n 9 || {
  echo "✗ Já tem uma publicação em andamento." >&2
  exit 1
}

no_ar() { curl -fsS -o /dev/null http://127.0.0.1:3002/ 2> /dev/null; }

echo "→ Recebendo a imagem nova..."
if docker image inspect portfolio-yasmin:latest > /dev/null 2>&1; then
  docker tag portfolio-yasmin:latest portfolio-yasmin:anterior
fi
if [ -n "$imagem_local" ]; then
  docker tag "$imagem_local" portfolio-yasmin:latest
else
  gunzip | docker load
fi

echo "→ Trocando a versão..."
docker compose up -d --remove-orphans

echo "→ Conferindo se subiu..."
for _ in $(seq 1 30); do
  if no_ar; then
    echo "✓ Portfólio no ar."
    docker image prune -f > /dev/null
    exit 0
  fi
  sleep 2
done

echo "✗ O portfólio não respondeu depois da troca." >&2
docker compose logs --tail 40 web >&2
if docker image inspect portfolio-yasmin:anterior > /dev/null 2>&1; then
  echo "→ Voltando para a versão anterior..." >&2
  docker tag portfolio-yasmin:anterior portfolio-yasmin:latest
  docker compose up -d web
  for _ in $(seq 1 30); do
    if no_ar; then
      echo "✓ A versão anterior voltou ao ar." >&2
      break
    fi
    sleep 2
  done
fi
exit 1
