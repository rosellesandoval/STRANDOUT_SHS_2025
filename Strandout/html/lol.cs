using System;

class Program
{
    /// <summary>
    /// Checks if a person is eligible to vote based on their age.
    /// </summary>
    /// <param name="age">The age of the person.</param>
    /// <returns>True if the person is 18 or older; otherwise, false.</returns>
    static bool CanVote(int age)
    {
        return age >= 18;
    }

    static void Main()
    {
        Console.Write("Enter your age: ");
        int userAge = Convert.ToInt32(Console.ReadLine());

        bool isEligible = CanVote(userAge);

        if (isEligible)
        {
            Console.WriteLine("You are eligible to vote.");
        }
        else
        {
            Console.WriteLine("You are not eligible to vote yet.");
        }
    }
}
