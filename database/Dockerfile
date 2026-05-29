# =============================================
# Dockerfile for MySQL Database
# =============================================
# Uses official MySQL image with custom initialization.

FROM mysql:8.0

# Copy the initialization SQL script
# Scripts in /docker-entrypoint-initdb.d/ run automatically
# when the container starts for the first time
COPY init.sql /docker-entrypoint-initdb.d/

# Set environment variables for MySQL
ENV MYSQL_ROOT_PASSWORD=rootpassword
ENV MYSQL_DATABASE=studentdb

# Expose MySQL port
EXPOSE 3306
