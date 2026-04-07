#!/bin/bash
export PATH="/opt/homebrew/bin:/usr/local/bin:/Users/techcross/.local/bin:$PATH"
exec node node_modules/.bin/next dev -p 9981 --webpack
