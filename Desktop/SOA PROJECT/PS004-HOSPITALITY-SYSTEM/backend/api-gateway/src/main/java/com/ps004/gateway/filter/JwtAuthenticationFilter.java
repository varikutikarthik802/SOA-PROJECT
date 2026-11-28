
package com.ps004.gateway.filter;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.stereotype.Component;

import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.List;

@Component
public class JwtAuthenticationFilter
        extends AbstractGatewayFilterFactory<JwtAuthenticationFilter.Config> {

    @Value("${app.jwt.secret}")
    private String jwtSecret;

    // Endpoints accessible without authentication
    private static final List<String> PUBLIC_PATHS = List.of(
            "/api/auth/register",
            "/api/auth/login",
            "/api/properties/public",
            "/api/rooms/public",
            "/api/rooms/health",
            "/actuator"
    );

    public JwtAuthenticationFilter() {
        super(Config.class);
    }

    @Override
    public GatewayFilter apply(Config config) {

        return (exchange, chain) -> {

            ServerHttpRequest request = exchange.getRequest();
            String path = request.getURI().getPath();

            // Allow browser CORS preflight requests
            if ("OPTIONS".equalsIgnoreCase(request.getMethod().name())) {
                return chain.filter(exchange);
            }

            // Allow public endpoints
            if (PUBLIC_PATHS.stream().anyMatch(path::startsWith)) {
                return chain.filter(exchange);
            }

            // Check Authorization header
            String authHeader = request.getHeaders()
                    .getFirst(HttpHeaders.AUTHORIZATION);

            if (authHeader == null
                    || !authHeader.startsWith("Bearer ")
                    || authHeader.length() <= 7) {

                return unauthorizedResponse(
                        exchange,
                        "Missing or invalid Authorization header"
                );
            }

            String token = authHeader.substring(7);

            try {

                // Validate JWT signature and expiration
                Claims claims = Jwts.parserBuilder()
                        .setSigningKey(getSigningKey())
                        .build()
                        .parseClaimsJws(token)
                        .getBody();

                String userId = claims.getSubject();
                String role = claims.get("role", String.class);
                String email = claims.get("email", String.class);

                if (userId == null || role == null || email == null) {
                    return unauthorizedResponse(
                            exchange,
                            "Required user information missing from token"
                    );
                }

                // Restrict admin endpoints
                boolean adminEndpoint =
                        path.startsWith("/api/admin/")
                        || path.startsWith("/api/auth/admin/");

                if (adminEndpoint && !"ADMIN".equals(role)) {
                    return forbiddenResponse(
                            exchange,
                            "Admin access required"
                    );
                }

                // Remove client-supplied identity headers
                ServerHttpRequest mutatedRequest = request.mutate()
                        .headers(headers -> {
                            headers.remove("X-Auth-User-Id");
                            headers.remove("X-Auth-User-Role");
                            headers.remove("X-Auth-User-Email");
                        })
                        .header("X-Auth-User-Id", userId)
                        .header("X-Auth-User-Role", role)
                        .header("X-Auth-User-Email", email)
                        .build();

                return chain.filter(
                        exchange.mutate()
                                .request(mutatedRequest)
                                .build()
                );

            } catch (Exception e) {

                return unauthorizedResponse(
                        exchange,
                        "Invalid or expired token"
                );
            }
        };
    }

    private Key getSigningKey() {

        byte[] keyBytes = Decoders.BASE64.decode(jwtSecret);

        return Keys.hmacShaKeyFor(keyBytes);
    }

    private Mono<Void> unauthorizedResponse(
            ServerWebExchange exchange,
            String message) {

        return writeError(exchange, HttpStatus.UNAUTHORIZED, message);
    }

    private Mono<Void> forbiddenResponse(
            ServerWebExchange exchange,
            String message) {

        return writeError(exchange, HttpStatus.FORBIDDEN, message);
    }

    private Mono<Void> writeError(
            ServerWebExchange exchange,
            HttpStatus status,
            String message) {

        ServerHttpResponse response = exchange.getResponse();

        response.setStatusCode(status);
        response.getHeaders().add(
                HttpHeaders.CONTENT_TYPE,
                "application/json"
        );

        String body = "{\"error\":\"" + message + "\"}";
        byte[] bytes = body.getBytes(StandardCharsets.UTF_8);

        return response.writeWith(
                Mono.just(response.bufferFactory().wrap(bytes))
        );
    }

    public static class Config {
    }
}
