package ktc.demo.dto;

import jakarta.validation.constraints.*;
import ktc.demo.enums.Gender;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeCreateRequest {
    @NotBlank
    @Size(min = 2, max = 50)
    private String fullName;

    @NotBlank
    @Email
    @Size(max = 100)
    private String email;

    private LocalDate dateOfBirth;

    private Gender gender;

    @NotBlank
    @Pattern(regexp = "^\\d{10}$", message = "Số điện thoại phải đúng 10 kí tự")
    private String phoneNumber;

    @NotNull
    private Boolean active;

    @NotBlank
    @Size(min = 8, max = 50)
    private String password;
}
