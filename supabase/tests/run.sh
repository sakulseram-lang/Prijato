#!/usr/bin/env bash
# Spustí migrace a testy bezpečnosti nad čerstvou lokální databází.
# Použití: PGHOST=/tmp PGPORT=5544 PGUSER=postgres ./supabase/tests/run.sh
set -euo pipefail
cd "$(dirname "$0")"
DB="prijato_test_$$"
psql -qXd postgres -c "create database $DB" >/dev/null
trap 'psql -qXd postgres -c "drop database $DB" >/dev/null' EXIT
run() { psql -qX -v ON_ERROR_STOP=1 -d "$DB" "$@"; }
run -f 00_auth_stub.sql
for f in ../migrations/*.sql; do run -f "$f"; done
run -f 10_rls.sql
run -f 20_flow.sql
run -f 30_pay_for_child.sql
