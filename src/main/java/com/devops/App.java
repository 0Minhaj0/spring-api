package com.devops;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.DeleteMapping;

import java.sql.*;
import java.util.*;

@SpringBootApplication
@RestController
public class App {

    public static void main(String[] args) {
        SpringApplication.run(App.class, args);
    }

    @GetMapping("/users")
    public List<Map<String, String>> getUsers() throws Exception {

        Class.forName("org.postgresql.Driver");

        Connection conn = DriverManager.getConnection(
                "jdbc:postgresql://192.168.56.102:5432/devopsdb",
                "devopsuser",
                "***REMOVED***"
        );

        Statement stmt =  conn.createStatement();

        ResultSet rs = stmt.executeQuery("SELECT * FROM users");

        List<Map<String, String>> list = new ArrayList<>();

        while (rs.next()) {

           Map<String, String> row = new HashMap<>();

           row.put("id", rs.getString("id"));
           row.put("name", rs.getString("name"));
           row.put("email", rs.getString("email"));

           list.add(row);
        }

        conn.close();

        return list;
     }

@PostMapping("/users")
public String addUser(@RequestBody User user) throws Exception {

    Class.forName("org.postgresql.Driver");

    Connection conn = DriverManager.getConnection(
             "jdbc:postgresql://192.168.56.102:5432/devopsdb",
             "devopsuser",
             "***REMOVED***"
    );

    String sql = "INSERT INTO users(name, email) VALUES(?, ?)";

    PreparedStatement ps = conn.prepareStatement(sql);

    ps.setString(1, user.getName());
    ps.setString(2, user.getEmail());

    ps.executeUpdate();

    conn.close();

    return "User Added Successfully";
}

@PutMapping("/users/{id}")
public String updateUser(@PathVariable int id, @RequestBody User user) throws Exception{

    Class.forName("org.postgresql.Driver");

    Connection conn =  DriverManager.getConnection(
           "jdbc:postgresql://192.168.56.102:5432/devopsdb",
           "devopsuser",
           "***REMOVED***"
     );

     String sql = "UPDATE users SET name=?, email=? WHERE id=?";

     PreparedStatement ps = conn.prepareStatement(sql);

     ps.setString(1, user.getName());
     ps.setString(2, user.getEmail());
     ps.setInt(3, id);

     int rows = ps.executeUpdate();

     conn.close();

     return "Rows Updated =" + rows;
     }

@DeleteMapping("/users/{id}")
public String deleteUser(@PathVariable int id) throws Exception{

     Class.forName("org.postgresql.Driver");

     Connection conn = DriverManager.getConnection(
         "jdbc:postgresql://192.168.56.102:5432/devopsdb",
         "devopsuser",
         "***REMOVED***"
     );

     String sql = "DELETE FROM users WHERE id=?";

     PreparedStatement ps = conn.prepareStatement(sql);

     ps.setInt(1, id);

     int rows = ps.executeUpdate();

     conn.close();

     return "Rows Deleted =" + rows;
     }
}


