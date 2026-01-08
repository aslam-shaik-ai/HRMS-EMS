package com.ems.www.security;

import java.util.Date;
import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import java.security.Key;

public class JwtUtil 
{
    private static final Key key = Keys.hmacShaKeyFor("ems_secret_key_ems_secret_key_ems".getBytes());

    private static final long EXPIRATION_TIME = 86400000; // 1 day

    public static String generateToken(String username, String role, String employeeId) 
    {
        return Jwts.builder()
                .setSubject(username)
                .claim("role", role)
                .claim("employeeId", employeeId)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }
    public static Claims validateToken(String token) 
    {
        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }
}
