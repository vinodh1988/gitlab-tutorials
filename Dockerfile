FROM httpd:2.4-alpine

# Copy the static website into Apache document root
COPY . /usr/local/apache2/htdocs/

# Expose Apache default port
EXPOSE 80
