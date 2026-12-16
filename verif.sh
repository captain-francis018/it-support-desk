for file in backend/.env backend/.env.docker; do
    if grep -qE '^SESSION_SECRET=.{32,}$' "$file"; then
        echo "$file : SESSION_SECRET présent"
    else
        echo "$file : SESSION_SECRET absent ou trop court"
    fi
done
