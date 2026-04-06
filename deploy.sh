#!/usr/bin/env bash

# Abortar si hay errores
set -e

# Build
npm run build

# Navegar a la carpeta de salida
cd dist

git init
git checkout -b deploy
git add -A
git commit -m 'deploy'

# Reemplaza <REPO_URL> con la URL de tu repo (ej. git@github.com:usuario/repo.git)
git push -f https://github.com/edgardegantea/gestionproyectosfr-frontend.git deploy

cd -