FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace
COPY . .
RUN mvn -pl contribution-service -am package -DskipTests
FROM eclipse-temurin:21-jre
COPY --from=build /workspace/contribution-service/target/contribution-service-1.0.0.jar app.jar
ENTRYPOINT ["java","-jar","/app.jar"]
