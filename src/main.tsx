import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'

const DEBUGGING = true

/* Todo app
  1. Behöver en lista över saker
  2. Lägga till uppgifter
  3. Input från användare för att lägga till uppgifter
  4. Deadlines (datumhantering, timers)
  5. arkiveringsfunktion
  6. Delete funktion
  7. Redigera
  8. Task + Deadline är en unik kombination
*/

// Case: Nått en deadline men inte markerat den manuellt => Markera som klar | Markera med annan färg | flyttas överst | notis | Röd text


// task + deadline är vår unika key
interface Todo_Item
{
  task: string,
  deadline: Date, 
  created: Date,
}

function todo_item_get_key(item: Todo_Item)
{
  return item.task + item.deadline.getTime()
}

function Task(todo_item: Todo_Item)
{
  console.log(todo_item_get_key(todo_item))
  return <li key={todo_item_get_key(todo_item)}>
    {todo_item.task}
  </li>
}

function TodoApp()
{
  const [active_tasks, set_active_tasks] = useState<Todo_Item[]>([])
  const [archived_tasks, set_archived_tasks] = useState<Todo_Item[]>([])

  return <main>

     <ol>{active_tasks.map(Task)}</ol>

    <form name="add_new_task" onSubmit={handle_new_task_form}>
      <input name="task" type="text"></input>
      <input name="deadline" type="date"></input>
      <input type="submit" value="Add new event"></input>
    </form>

  </main>

  function handle_new_task_form(event: React.FormEvent<HTMLFormElement>)
  {
    event.preventDefault()

    console.log(event)

    const created = new Date()
    const form_data_deadline : string = event.currentTarget.deadline.value
    const form_data_text: string = event.currentTarget.task.value

    
    if(form_data_deadline && form_data_text)
    {
      let deadline = new Date(Date.parse(form_data_deadline))

      function zero_out(time: Date)
      {
        time.setHours(0)
        time.setMinutes(0)
        time.setSeconds(0)
        time.setMilliseconds(0)
      }

      zero_out(created)
      zero_out(deadline)

      add_active_task(form_data_text, deadline, created)
    }
  }

  function add_active_task(task: string, deadline: Date, created: Date)
  {
    // ingen validering
    // - delar innehåll 
    // - är created ett valid datum för ett created datum: är created - now() === 0
    // - hur ska vi hantera deadlines
    // vad gör vi om created inte är ett valid datum?
    if(!active_tasks.find(t => t.task === task && t.deadline.getTime() === deadline.getTime()))
    {
      set_active_tasks(a => [{task, deadline, created}, ...a]) // detta är tillräckligt ifall vi endast vill skapa ett nytt item
    }
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TodoApp />
  </StrictMode>,
)
