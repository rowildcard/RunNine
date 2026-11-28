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
