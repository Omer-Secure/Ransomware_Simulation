# Ransomware_Simulation
This project is an educational and interactive web-based simulation of a ransomware attack on a Windows 11 environment. Built with HTML, CSS, JavaScript, and Node.js (Express), it's designed to raise awareness about the dangers of downloading and executing unverified files, such as fake installers.

### ⚠️ Disclaimer
**This project is for educational purposes only.** It does NOT contain any actual malware and does not encrypt or damage any real files on your computer. It is a visual simulation designed to demonstrate how ransomware operates and the psychological impact of an attack.

## Project Structure
- `server.js`: The Node.js Express server that serves the simulation locally.
- `public/index.html`: The main UI structure displaying a simulated Windows 11 desktop and the ransomware decryption tool GUI.
- `public/style.css`: All the styling rules, including animations (glitches) and taskbar/icon layouts.
- `public/script.js`: Handles interactivity, the fake clock, icon selection, the infection sequence (fake file encryption), and the simulated decryptor logic with a countdown timer.

## How to Run the Simulation
1. **Prerequisites**: Make sure you have [Node.js](https://nodejs.org/) installed on your machine.
2. **Install Dependencies**:
   Open a terminal in the project directory and run:

   ```bash
   npm install
   ```
   _Note: This will install Express._

3. **Start the Server**:
   Run the following command to boot up the simulation server:

   ```bash
   npm start
   ```

   or

   ```bash
   node server.js
   ```

4. **Access the Simulation**:
   Open your web browser and navigate to:
   [http://localhost:3001](http://localhost:3001)

5. **Triggering the Infection**:
   On the simulated desktop, double-click the file named `Minecraft_Installer.exe` to trigger the ransomware infection sequence. Watch the files lock and the Wana Decrypt0r 2.0 GUI appear!
