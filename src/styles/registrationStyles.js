export const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Montserrat:wght@300;400;600;700&display=swap');
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Montserrat', sans-serif;
    font-weight: 300;
    background: #fcf8f1;
    color: #333;
  }

  .container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: linear-gradient(135deg, #fcf8f1 0%, #f5eee0 100%);
  }

  .lang-switcher {
    position: fixed;
    top: 20px;
    right: 20px;
    display: flex;
    gap: 10px;
    z-index: 1000;
  }

  .lang-btn {
    font-family: 'Montserrat', sans-serif;
    padding: 8px 14px;
    border: 2px solid #bba679;
    background: transparent;
    color: #6f5d3f;
    cursor: pointer;
    font-size: 11px;
    font-weight: 600;
    transition: all 0.3s ease;
    border-radius: 4px;
    letter-spacing: 1px;
  }

  .lang-btn:hover {
    border-color: #d1bc8c;
  }

  .lang-btn.active {
    background: #f3e8d1;
    color: #3b2e1c;
    border-color: #e6d2a6;
  }

  .main-card {
    flex: 1;
    display: flex;
    flex-direction: column;
    max-width: 600px;
    width: 100%;
    margin: 0 auto;
    padding: 40px 20px;
    justify-content: center;
  }

  .header {
    text-align: center;
    margin-bottom: 40px;
    animation: slideDown 0.5s ease-out;
  }

  .brand-title {
    font-size: 48px;
    font-weight: 700;
    color: #3b2e1c;
    letter-spacing: 2px;
    margin-bottom: 8px;
  }

  .brand-subtitle {
    font-size: 14px;
    color: #8a795c;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  .content {
    background: #fff;
    padding: 40px;
    border-radius: 8px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    animation: fadeIn 0.6s ease-out;
  }

  .form-title {
    font-size: 24px;
    color: #000;
    margin-bottom: 8px;
    font-weight: 600;
  }

  .form-desc {
    color: #666;
    font-size: 14px;
    margin-bottom: 28px;
  }

  .form-group {
    margin-bottom: 20px;
  }

  .form-group label {
    display: block;
    margin-bottom: 8px;
    font-size: 13px;
    color: #333;
    font-weight: 500;
  }

  .form-group input {
    width: 100%;
    padding: 12px 14px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 14px;
    transition: all 0.3s ease;
    color: #333;
  }

  .form-group input:focus {
    outline: none;
    border-color: #000;
    box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.05);
  }

  .submit-btn {
    width: 100%;
    padding: 14px;
    background: #000;
    color: #fff;
    border: none;
    border-radius: 4px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    letter-spacing: 0.5px;
  }

  .submit-btn:hover:not(:disabled) {
    background: #222;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  }

  .submit-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .success-screen {
    text-align: center;
    animation: fadeIn 0.4s ease-out;
  }

  .checkmark {
    font-size: 60px;
    margin-bottom: 20px;
  }

  .success-title {
    font-size: 22px;
    color: #000;
    margin-bottom: 12px;
    font-weight: 600;
  }

  .success-desc {
    color: #666;
    font-size: 14px;
    line-height: 1.6;
  }

  .message {
    padding: 12px 16px;
    border-radius: 4px;
    margin-bottom: 16px;
    font-size: 13px;
    animation: fadeIn 0.3s ease-out;
  }

  .message.error {
    background: #fee;
    color: #c33;
    border: 1px solid #fcc;
  }

  .message.success {
    background: #efe;
    color: #3c3;
    border: 1px solid #cfc;
  }

  .footer {
    padding: 20px;
    text-align: center;
    color: #888;
    font-size: 13px;
    margin-top: auto;
  }

  .footer-text {
    color: #5b4a30;
    font-weight: 600;
  }

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @media (max-width: 600px) {
    .brand-title {
      font-size: 36px;
    }

    .content {
      padding: 28px 20px;
    }

    .form-title {
      font-size: 20px;
    }

    .submit-btn {
      padding: 12px;
      font-size: 13px;
    }

    .lang-switcher {
      top: 12px;
      right: 12px;
      gap: 6px;
    }

    .lang-btn {
      padding: 6px 10px;
      font-size: 11px;
    }
  }

  [dir="rtl"] {
    direction: rtl;
    text-align: right;
  }

  [dir="rtl"] .lang-switcher {
    left: 20px;
    right: auto;
  }

  [dir="rtl"] .form-group label {
    text-align: right;
  }

  [dir="rtl"] .form-group input {
    text-align: right;
  }
`;
