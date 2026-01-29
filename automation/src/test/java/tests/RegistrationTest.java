package tests;

import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.annotations.AfterTest;
import org.testng.annotations.BeforeTest;
import org.testng.annotations.Test;

public class RegistrationTest {

    WebDriver driver;

    @BeforeTest
    public void setup() {
        WebDriverManager.chromedriver().setup();
        driver = new ChromeDriver();
        driver.manage().window().maximize();
    }

    // ✅ TEST 1: Verify Registration Page Opens
    @Test
    public void openRegistrationPage() {
        driver.get("file:///D:/Desktop/registration-system/frontend/index.html");

        System.out.println("Page Title: " + driver.getTitle());
        System.out.println("Page URL: " + driver.getCurrentUrl());
    }

    // ❌ TEST 2: Negative Test – Submit Empty Form & Verify Inline Errors
    @Test
    public void submitEmptyForm_shouldShowInlineErrors() throws InterruptedException {

        driver.get("file:///D:/Desktop/registration-system/frontend/index.html");

        // Click submit without filling required fields
        driver.findElement(By.id("submitBtn")).click();


        Thread.sleep(1500);


        boolean errorDisplayed =
                driver.findElements(By.className("error")).size() > 0;

        System.out.println("Inline errors displayed: " + errorDisplayed);

        if (!errorDisplayed) {
            throw new AssertionError("❌ Inline validation errors not displayed");
        }
    }

    @AfterTest
    public void tearDown() {
        driver.quit();
    }
}
