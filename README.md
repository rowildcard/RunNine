# Run Nine
This is a simple, raw **web game** I'm calling Run Nine. 

## Description
This is a game that came pre-installed on a long, long-ago Windows machine I owned. I loved the game. 

### The Game
The goal is to arrange 81 tiles into 9 sequences from 1 to 9. 
The game board is 10 rows with 9 slots. This creates 9 empty slots on the board that the player uses to rearrange the tiles. 

TBD
- Insert game sample images.
- Rules
- Scoring
- Profiles

### Development Story
After OS updates and new Window machines, the game disappeared. I had no idea what it was called but I tried, fruitlessly, to find a version of it. 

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

# Getting Started

## Dependencies
- macOS Tahoe 26.6.2
- Javascript
- gh version 2.106.0 (2026-11-25)
  - [GitHub CLI](https://github.com/cli/cli/releases/tag/v2.106.0)
- Homebrew 7.0.17
- ohmyz.sh master (87aa1a9)
  - $ omz version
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
   2. If needed, install [Homebrew](https//brew.sh).
   3. If needed, install the [GitHub CLI](https://cli.github.com/).
   4. Set the git `user.name` and `user.email`.
      - `git config --global user.name "ROWildcard"`
      - `git config --global user.email "hackysack181@yahoo.com"`
   5. Log into gh and follow instructions. 
      - `gh auth login`
   5. Navigate to the folder where you want to save the project.
   6. Clone the repo using GitHub CLI.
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

## Help
TBD

## Authors
rowildcard
leatherwing

## Version History
0.0
in Development

# RunNine
web game

1. in Browser: 
   1. Install VS Code
2. in GitHub: 
   1. Create a repo with a README and .gitignore. 
3. in iTERM on the ~ path (optional):
   1. install myzsh
      1. www.ohmyzsh.sh
   2. Pick a theme
      1. [Themes](https://github.com/ohmyzsh/ohmyzsh/wiki/Themes)
   3. Edit the .ohmyzsh file with your chosen theme
      1. vim .ohmyzsh
      2. :i <enter>
      3. use arrow keys to navigate down to ZSH_THEME to change theme
      4. :wq // to quit and save the file
   4. restart iTERM
   5. install brew
      1. www.brew.sh
   6. install gh
      1. [GitHub CLI](https://cli.github.com/)
   7. set user.name and user.email —globally
      1. `git config --global user.name "ROWildcard"`
      2. `g`it config --global user.email "hackysack181@yahoo.com"
   8. Navigate to the folder where you want to save the project.
   9. Clone the repo using gh cli
      - You are now on your main branch
      - This is an empty repo with just a README and .gitignore file

When you're ready to contribute code to the repo:
1. in iTERM on the project path:
   1. create a branch and check it out
      > git branch -b branchname
2. in VS Code:
      1. >File >Open folder and select the repo folder
         - Your folder tree will appear. There should be a README and .gitignore
      2. Tap the Source Control button
         - You should see a message, "*Enter to commit to "branchname"
         - 
