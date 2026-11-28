package com.ventureseed.auth.dto;

import com.ventureseed.auth.entity.Role;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserDto {
    private String id;
    private String name;
    private String username;
    private String email;
    private Role role;
    private String avatar;
    private String title;
    private String bio;
    private String location;
    private String joinedDate;
}
