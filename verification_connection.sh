for file in .env .env.docker .env.postgres; do
    echo "=== $file ==="
    for var in DB_PASSWORD POSTGRES_PASSWORD; do
        if grep -qE "^${var}=.+" "$file"; then
            echo "$var : renseigné"
        else
            echo "$var : absent ou vide"
        fi
    done
done
