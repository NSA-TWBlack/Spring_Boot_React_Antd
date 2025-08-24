package ktc.demo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import ktc.demo.enums.Gender;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeUpdateRequest {
    @NotBlank
    @Size(min = 2, max = 100)
    private String fullName;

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
