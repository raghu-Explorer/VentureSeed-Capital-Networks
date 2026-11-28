FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace
COPY . .
RUN mvn -pl campaign-service -am package -DskipTests
FROM eclipse-temurin:21-jre
COPY --from=build /workspace/campaign-service/target/campaign-service-1.0.0.jar app.jar
ENTRYPOINT ["java","-jar","/app.jar"]
