let one = "Honestly, this web app is giving major slay energy. The code’s cleaner than my search history, and the UI? Smooth like butter on a SSD. I was vibing with dark mode until the page started roasting me for writing spaghetti JS. Anyway, I lowkey deployed it, cried a little, pushed to GitHub, and now I'm just chilling, pretending I didn’t break production."
let two = "I typed like two lines of code and now I’m in my ‘I’m basically a hacker’ era. The IDE froze, I panicked, googled ‘why does nothing work’, then rage quit and made iced coffee. Honestly? That’s growth. The website might be broken but my delusion remains undefeated."
let three = "I opened the codebase and it stared back, whispering secrets in minified functions. Every time I fix a bug, two more rise like hydra heads from the backlog. I named a variable ‘temp’ six months ago — it's now the backbone of the entire system. My CSS is 800 lines of broken dreams and !important declarations. But I deploy anyway, because the chaos is the point."
let four = "Shadows flickered on the wall as the screen came to life, humming with quiet electricity. Somewhere in the code, a forgotten function waited to be called, like a ghost in a basement no one visited anymore. The cursor blinked steadily, daring you to type something meaningful, or at least clever."
let five = "The world outside spun fast, but inside this tab, time moved differently. Every word felt heavier than it should, like dragging thoughts through molasses. You weren’t writing for an audience—you were trying to prove to yourself that the thoughts still flowed, that the syntax still mattered."
let six = "By the third paragraph, nothing made sense and everything did. Maybe the universe was just a looping block of logic wrapped in conditional statements. Maybe this generator wasn’t random at all—maybe it always knew what you needed to hear: keep going."
let result = document.getElementById("result")
let gen  = document.getElementById("gen")
let all = [one,two,three]
gen.addEventListener("click",function(){
    let random = Math.floor(Math.random()*all.length)
  result.textContent =all[ random];
})


