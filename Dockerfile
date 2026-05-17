FROM eclipse-temurin:11-jre-jammy

WORKDIR /app

# Download IBKR Client Portal Gateway
RUN apt-get update && apt-get install -y wget unzip curl && \
    wget -q "https://download2.interactivebrokers.com/portal/clientportal.gw.zip" -O gateway.zip && \
    unzip -q gateway.zip && \
    rm gateway.zip && \
    mv clientportal.gw/* . && \
    rm -rf clientportal.gw

# Copy config
COPY conf.yaml root/conf.yaml

EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
  CMD curl -sk https://localhost:5000/v1/api/iserver/auth/status || exit 1

CMD ["bin/run.sh", "root/conf.yaml"]
