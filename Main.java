import java.util.Scanner;

public class Main {

    // Question 1: Print numbers from 1 to 10
    static void printNumbers() {
        for (int i = 1; i <= 10; i++) {
            System.out.print(i + " ");
        }
        System.out.println();
    }

    // Question 2: Multiplication table
    static void multiplicationTable(int num) {
        for (int i = 1; i <= 10; i++) {
            System.out.println(num + " x " + i + " = " + (num * i));
        }
    }

    // Question 3: Check prime number
    static void checkPrime(int num) {
        if (num <= 1) {
            System.out.println("Not a prime number");
            return;
        }

        boolean isPrime = true;
        for (int i = 2; i * i <= num; i++) {
            if (num % i == 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime)
            System.out.println("Prime number");
        else
            System.out.println("Not a prime number");
    }

    // Question 5: Square of a number
    static int square(int num) {
        return num * num;
    }

    // Question 6: Sum, Subtraction, Multiplication
    static void calculate(int a, int b) {
        System.out.println("Sum = " + (a + b));
        System.out.println("Subtraction = " + (a - b));
        System.out.println("Multiplication = " + (a * b));
    }

    // Question 7: Total and Average of 5 numbers
    static void totalAndAverage(Scanner sc) {
        int total = 0;
        for (int i = 1; i <= 5; i++) {
            System.out.print("Enter number " + i + ": ");
            while (!sc.hasNextInt()) {
                System.out.print("Please enter a valid integer: ");
                sc.next();
            }
            int num = sc.nextInt();
            total += num;
        }

        double average = total / 5.0;
        System.out.println("Total = " + total);
        System.out.println("Average = " + average);
    }

    // Question 8: Student Grading System
    static void gradeSystem(int marks) {
        if (marks >= 80)
            System.out.println("Grade A");
        else if (marks >= 60)
            System.out.println("Grade B");
        else if (marks >= 40)
            System.out.println("Grade C");
        else
            System.out.println("Fail");
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Question 1
        printNumbers();

        // Question 2
        System.out.print("\nEnter a number for multiplication table: ");
        int tableNum = readInt(sc);
        multiplicationTable(tableNum);

        // Question 3
        System.out.print("\nEnter a number to check prime: ");
        int primeNum = readInt(sc);
        checkPrime(primeNum);

        // Question 5
        System.out.print("\nEnter a number to find square: ");
        int sqNum = readInt(sc);
        System.out.println("Square = " + square(sqNum));

        // Question 6
        System.out.print("\nEnter two numbers: ");
        int a = readInt(sc);
        int b = readInt(sc);
        calculate(a, b);

        // Question 7
        System.out.println("\nEnter five numbers:");
        totalAndAverage(sc);

        // Question 8
        System.out.print("\nEnter student marks: ");
        int marks = readInt(sc);
        gradeSystem(marks);

        sc.close();
    }

    private static int readInt(Scanner sc) {
        while (!sc.hasNextInt()) {
            System.out.print("Please enter a valid integer: ");
            sc.next();
        }
        return sc.nextInt();
    }
}
