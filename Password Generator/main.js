 // Function to generate a random password

          function generatePassword(length = 16) {
               const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-_=+[]{}|;:'\",.<>/?`~";
               let password = '';
               for (let i = 0; i < length; i++) {
                    password += characters.charAt(Math.floor(Math.random() * characters.length));
               }
               return password;
          }

          const passwordDisplay = document.getElementById('password-display');
          const copyButton = document.getElementById('copy-button');
          const refreshButton = document.getElementById('refresh-button');
          const messageBox = document.getElementById('message-box');

          // Function to show a message in the message box

          function showMessage(text, color) {
               messageBox.textContent = text;
               messageBox.style.color = color;
               messageBox.style.opacity = '1';
               setTimeout(() => {
                    messageBox.style.opacity = '0';
               }, 3000);
          }

          // Event listener for the refresh button

          refreshButton.addEventListener('click', () => {
               passwordDisplay.textContent = generatePassword();
               showMessage('New password generated!', 'green');
          });

          // Event listener for the copy button

          copyButton.addEventListener('click', () => {
               const password = passwordDisplay.textContent;
               if (password) {
                    if (navigator.clipboard) {
                         navigator.clipboard.writeText(password).then(() => {
                              showMessage('Password copied to clipboard!', 'blue');
                         }).catch(err => {
                              console.error('Failed to copy password: ', err);
                              fallbackCopyTextToClipboard(password);
                         });
                    } else {
                         fallbackCopyTextToClipboard(password);
                    }
               } else {
                    showMessage('Nothing to copy!', 'red');
               }
          });

          function fallbackCopyTextToClipboard(text) {
               const textArea = document.createElement("textarea");
               textArea.value = text;

               textArea.style.position = 'fixed';
               textArea.style.top = '0';
               textArea.style.left = '0';
               textArea.style.width = '2em';
               textArea.style.height = '2em';
               textArea.style.padding = '0';
               textArea.style.border = 'none';
               textArea.style.outline = 'none';
               textArea.style.boxShadow = 'none';
               textArea.style.background = 'transparent';

               document.body.appendChild(textArea);
               textArea.focus();
               textArea.select();

               try {
                    document.execCommand('copy');
                    showMessage('Password copied to clipboard!', 'blue');
               } catch (err) {
                    console.error('Fallback: Failed to copy text: ', err);
                    showMessage('Failed to copy password!', 'red');
               } finally {
                    document.body.removeChild(textArea);
               }
          }

          window.onload = () => {
               passwordDisplay.textContent = generatePassword();
          };
