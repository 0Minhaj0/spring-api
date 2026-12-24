
package com.devops;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;

import java.sql.*;
import java.util.*;

@SpringBootApplication
@RestController
public class App {

    public static void main(String[] args) {
        SpringApplication.run(App.class, args);
    }

    // Common database connection method
    private Connection getConnection() throws Exception {

        String url = System.getenv("DB_URL");
        String username = System.getenv("DB_USERNAME");
        String password = System.getenv("DB_PASSWORD");

        if (url == null || username == null || password == null) {
            throw new IllegalStateException(
                "Database environment variables are missing"
            );
        }

        Class.forName("org.postgresql.Driver");

        return DriverManager.getConnection(url, username, password);
    }

    // READ
    @GetMapping("/users")
    public List<Map<String, String>> getUsers() throws Exception {

        List<Map<String, String>> list = new ArrayList<>();

        String sql = "SELECT * FROM users";

        try (Connection conn = getConnection();
             Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery(sql)) {

            while (rs.next()) {

                Map<String, String> row = new HashMap<>();

                row.put("id", rs.getString("id"));
                row.put("name", rs.getString("name"));
                row.put("email", rs.getString("email"));

                list.add(row);
            }
        }

        return list;
    }

    // CREATE
    @PostMapping("/users")
    public String addUser(@RequestBody User user) throws Exception {

        String sql = "INSERT INTO users(name, email) VALUES(?, ?)";

        try (Connection conn = getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setString(1, user.getName());
            ps.setString(2, user.getEmail());

            ps.executeUpdate();
        }

        return "User Added Successfully";
    }

    // UPDATE
    @PutMapping("/users/{id}")
    public String updateUser(
            @PathVariable int id,
            @RequestBody User user) throws Exception {

        String sql = "UPDATE users SET name=?, email=? WHERE id=?";

        try (Connection conn = getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setString(1, user.getName());
            ps.setString(2, user.getEmail());
            ps.setInt(3, id);

            int rows = ps.executeUpdate();

            return "Rows Updated =" + rows;
        }
    }

    // DELETE
    @DeleteMapping("/users/{id}")
    public String deleteUser(@PathVariable int id) throws Exception {

        String sql = "DELETE FROM users WHERE id=?";

        try (Connection conn = getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setInt(1, id);

            int rows = ps.executeUpdate();

            return "Rows Deleted =" + rows;
        }
    }
}

