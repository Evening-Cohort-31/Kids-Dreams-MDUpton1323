# Events and Debugging Assessment

Time to assess how well you have learned to use the debugging tools in Chrome Dev Tools, and writing click event listeners. This application is to show kids with illnesses and the memories the would like to make. Celebrities sign up to help kids make memories.

> 🧨 Make sure you answer the vocabulary and understanding questions at the end of this document before notifying your coaches that you are done with the project

## Event Listeners to Create

1. When the kid name is clicked, it should display their wish.
1. When the celebrity name is clicked, it should display their sport.
1. The pairings list should should contain the pairing in the following format.
    ```html
    {child name} will be making memories with {celebrity name}, a {celebrity sport} star, by {child wish}
    ```

Below is an animation showing how the application should look when complete and how the event listeners should work.

<img src="./images/debugging-events-assessment.gif" width="700px">

## Setup

Your instruction team will provide a link for you to create your assessment repository. Once your repo is created, clone it to your machine.

1. Make sure you are in your `workspace` directory.
1. `git clone {github repo SSH string}`.
1. `cd` into the directory it creates.
1. `code .` to open the project code.
1. Use the `serve` command to start the web server.
1. Open the URL provided in Chrome.

Make sure your Developer Tools are open at all times while working on this project. Use the messages provided in the Console to determine what code needs to be fixed or implemented, and use breakpoints in the Sources tab to step through your code as you debug.

## Vocabulary and Understanding

Before you click the "Complete Assessment" button on the Learning Platform, add your answers below each question and make a commit.

1. When a child is clicked on in the browser, which module contains the code that will execute on that event happening? Can you explain the algorithm of that logic?
   > Kids.js, begins with the eventListner that is being added, it is waiting for something to be clicked on, in this case the Child's name. Once clicked the clickEvent.target identifies what has been clicked on and will check the data attribute to see if that is correct and then execute what was clicked on by checking our data and then put out a window alert with the information within the template literal.
2. In the **Pairings** module, why must the `findCelebrityMatch()` function be invoked inside the `for..of` loop that iterates the kids array?
   > Each kid needs to be matched with the specific celelbrity id within the object in database.js. because it is invoked within the for loop helps iterate through each child to find that match.
3. In the **CelebrityList** module, can you describe how the name of the sport that the celebrity plays can be displayed in the window alert text?
   > When a celebrities name is clicked on the event listner notices and accesses the stored data through data-sport HTML data attribute, the string interpolation inside that data is ${celebrity.sport} the alert then displays the sport the celebrity plays because of window alert I have setup.
4. Can you describe, in detail, the algorithm that is in the `main` module?
   > We have our modules that we are importing at the very beginning, the const mainContainer = document.querySelector("#container") will be the target element that renders all content. After that we have the HTML structure that is setup within a template literal. Within that we have our main header, sections for Kids and Celebrities and then an article class for Pairings. Then we call the entire HTML with mainContainer.innerHTML = applicationHTML.