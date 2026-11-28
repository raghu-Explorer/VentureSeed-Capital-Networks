FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace
COPY . .
RUN mvn -pl eureka-server -am package -DskipTests
FROM eclipse-temurin:21-jre
COPY --from=build /workspace/eureka-server/target/eureka-server-1.0.0.jar app.jar
ENTRYPOINT ["java","-jar","/app.jar"]
