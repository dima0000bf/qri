# https://stackoverflow.com/questions/8169999/how-can-i-create-a-self-signed-cert-for-localhost

NAME="cert"

echo "Usage:"
echo "bash cert.sh yourDomainName"
echo "otherwise, it will use the default value: localhost"

if [ -z "$1" ]; then
  DOMAIN="localhost"
else
  DOMAIN="$1"
fi
echo "Generating cert for: $DOMAIN ..."

# 1
openssl req -x509 -out "${NAME}.crt" -keyout "${NAME}.key" \
  -newkey rsa:2048 -nodes -sha256 -days 365 \
  -subj "/CN=${DOMAIN}" -extensions EXT -config <( \
   printf "[dn]\nCN=${DOMAIN}\n[req]\ndistinguished_name = dn\n[EXT]\nsubjectAltName=DNS:${DOMAIN}\nkeyUsage=digitalSignature\nextendedKeyUsage=serverAuth")

# 2
open "${NAME}.crt"

# 3
echo "MacOS: In Keychain Access, double-click on this new cert. Expand the arrow next to "Trust" and choose to "Always trust"
