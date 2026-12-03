# Run Nine
This is a simple solitaire **web game** I'm calling Run Nine. 

## Description
A single player must arrange 9 sequences on the board before running out of moves. 
The sequences come from 81 tiles in 3 different colors numbered 1 to 9. 
The game board has 10 rows with 9 slots. This creates 9 empty slots on the board that the player uses to rearrange the tiles. 

### The Game

TODO in README
- Insert game sample images.
- Rules
- Scoring
- Profiles

### Development Story
There was a game that came preinstalled on an old windows machine that I loved. It disappeared on subsequent machines. I tried to find some version of the game but I didn't even know what it was called. 

I drew up web app designs not long after and started the project many different times in Windows and iOS. After so many false starts I needed to know what _roadblocks_ were keeping me from finishing and _exactly_ what I wanted this project to accomplish.

#### Roadblocks
1. Trying to use the latest and greatest tech to develop the game.
   - When you try to learn a new language, architecture, library, or IDE, it seems to cascade into more and more new things. I would eventually get bogged down in unsolvable setup issues.
2. Designing too many features.
   - I have designs for all the original features but it bloated the number of development tasks that gave little payoff.
  
#### Goals
1. Play the game.
   - I just want to be able to play this game. Just get it done.
3. Enjoy the development.
   - I am retired and, even though I enjoy development, I don't want to spend my time learning new tech. This may be a one off so I'm using the tools I'm familiar with. 

# In Progress
See the [Epics](https://github.com/rowildcard/RunNine/wiki) in progress. 

# Getting Started

## Dev Environment
- macOS Tahoe 26.6.2
- Visual Studio Code 1.148.0
- Javascript
- CSS
- HTML5

## Dependencies
- Node.js 26.14.0 _(optional)_
   - runs javascript outside of a browser
   - nvm 11.21.3 
      - Node.js version manager
- gh version 2.106.0 (2026-11-25)
  - [GitHub CLI](https://github.com/cli/cli/releases/tag/v2.106.0)
  - connects your GitHub account to VS Code
- Homebrew 7.0.17
   - OS package manager
- ohmyz.sh master (87aa1a9)
  - MacOS or Linux
  - $ omz version
  - manages Z shell configurations
- Browsers
  - Safari 26.6.2
  - Chrome 158.0.8127.37
  - _No consideration was made for any other browsers or for older browser versions. These are the browsers I use so I made sure the game worked in those._ 

## Installing
1. Using a browser: 
   1. Install [VS Code](https://code.visualstudio.com).
   2. Navigate to your GitHub account.
   3. Create a repo with a README and .gitignore for Node. 
3. Using iTERM on the ~ path:
   1. Install [ohmyzsh](https://ohmyz.sh) _(optional)_.
      1. Pick a [theme](https://github.com/ohmyzsh/ohmyzsh/wiki/Themes) _(optional)_.
      2. Edit the .ohmyzsh file with your chosen theme _(optional)_.
         - `$ vim .ohmyzsh`
         - `:i`  // and hit Enter
            _Use arrow keys to navigate down to ZSH_THEME to change theme._
         - `:wq` // to quit and save the file
      3. Restart iTERM.
   2. Install [node.js](https://nodejs.org/en/download).
      - Follow the instructions on the site. 
   3. If needed, install [Homebrew](https//brew.sh).
   4. If needed, install the [GitHub CLI](https://cli.github.com/).
   5. Set the git `user.name` and `user.email`.
      - `git config --global user.name "ROWildcard"`
      - `git config --global user.email "hackysack181@yahoo.com"`
   6. Log into gh and follow instructions. 
      - `gh auth login`
   7. Navigate to the folder where you want to save the project.
   8. Clone the repo using GitHub CLI.
      - You are now on the `main` branch.
      - This is an empty repo with just a `README` and `.gitignore` file.

When you're ready to contribute code to the repo:
1. In iTERM on the project path:
   1. Create a branch and check it out.
      - `$ git branch -b _branchname_`
2. In VS Code:
      1. Go to `>File >Open folder` and select the repo folder.
         - Your folder tree will appear in VS Code. There should be a `README` and `.gitignore` file.
      2. Tap the Source Control button.
         - You should see a message, "*Enter to commit to "_branchname_".

## Executing program
1. Open Safari or Chrome browser.
2. Select >File >Open File...
   - A file picker window should open.
3. Navigate to the `RunNine` folder and select `index.html`.

## Authors
- rowildcard
- leatherwing

## Version History
0.0 11-28-2026
in Development ([Epics](https://github.com/rowildcard/RunNine/wiki))
