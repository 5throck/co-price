#!/bin/bash
export PATH="/Users/techcross/.nvm/versions/node/v24.11.1/bin:/opt/homebrew/bin:/usr/local/bin:/Users/techcross/.local/bin:$PATH"
exec node node_modules/.bin/next dev -p 9981 --webpack
