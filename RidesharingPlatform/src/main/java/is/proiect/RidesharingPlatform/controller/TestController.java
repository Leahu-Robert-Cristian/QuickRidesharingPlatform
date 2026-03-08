package is.proiect.RidesharingPlatform.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {
    @GetMapping("/api/test/public")
    public String publicTestEndpoint(){
        return "PUBLIC endpoint";
    }

    @GetMapping("/api/test/protected")
    @ResponseBody
    public String protectedTestEndpoint(){
        System.out.println("--- METODA 'protectedTestEndpoint' A FOST APELATĂ! ---");
        return "PROTECTED endpoint";
    }
}
