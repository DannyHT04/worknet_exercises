
import './App.css'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
function App() {
  const animals = ["cat", "dog", "hamster", "parrot", "turtle"];
  const users = [
  { id: 1, name: "Alice", age: 17 },
  { id: 2, name: "Bob", age: 22 },
  { id: 3, name: "Charlie", age: 15 },
];
 return (
  <>
  <h1 className='mb-5'>Worknet Exercises</h1>
    <div className="grid gap-6">
      {/* ------------------------------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>1. useState Counter</CardTitle>
          <CardDescription>
            Create a state variable called count. 
            Add buttons to increment and decrement it. Display its value in a p tag.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* CODE HERE */}
        </CardContent>
      </Card>

      {/* ------------------------------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>2. Conditional Render with Ternary</CardTitle>
          <CardDescription>
            Complete Exercise 1 first.
            If count is even, display "Even Number". If odd, display "Odd Number".
            Use a ternary expression.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* CODE HERE */}
        </CardContent>
      </Card>

      {/* ------------------------------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>3. useEffect with Message</CardTitle>
          <CardDescription>
            Use useEffect to log the current count whenever it changes. Hint: Check how to use useEffect with dependencies. 
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* CODE HERE */}
        </CardContent>
      </Card>

      {/* ------------------------------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>4. Props Example</CardTitle>
          <CardDescription>
            Create an array called fruits and create a component called FruitList that accepts
            items as a prop. Map through the fruits array
            and display each fruit inside a list.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* CODE HERE */}
          {/* Example: <FruitList items={fruits}/> */}
        </CardContent>
      </Card>

      {/* ------------------------------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>5. Event Handling</CardTitle>
          <CardDescription>
            Create an input box and a button. On button click, display what they wrote in a p tag.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* CODE HERE */}
        </CardContent>
      </Card>
      {/* ------------------------------------------- */}
        <Card>
        <CardHeader>
          <CardTitle>6. Show/Hide Toggle</CardTitle>
          <CardDescription>
            Create a button that toggles a message. If state is true, display
            "Hello World!". If false, hide it.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* CODE HERE */}
        </CardContent>
      </Card>
      {/* ------------------------------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>7. Conditional Styling</CardTitle>
          <CardDescription>
            Display a number from useState. Create an input that the user can change that useState (allow numbers only). If it's greater than 10, show "Big".
            Else show "Small". Use a ternary.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* CODE HERE */}
        </CardContent>
      </Card>

      {/* ------------------------------------------- */}
        <Card>
        <CardHeader>
          <CardTitle>8. Toggle List Visibility</CardTitle>
          <CardDescription>
            Use useState to toggle showing/hiding the
            animals array. Button text should be a ternary:
            “Show List” / “Hide List”.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* CODE HERE */}
        </CardContent>
      </Card>

      {/* ------------------------------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>9. Age Gate (Conditional + Ternary)</CardTitle>
          <CardDescription>
            Map users. For each user, show a line:
            “{`<name>`} is {`<age>`} — {`<status>`}”, where{" "}
            &lt;status&gt; is “Adult” if age ≥ 18, otherwise
            “Minor” (use a ternary). Add a conditional styling, if status is adult, make the text green, else make the text red
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* CODE HERE */}
        </CardContent>
      </Card>

      {/* ------------------------------------------- */}

    </div>
  </>
  );
}

export default App
