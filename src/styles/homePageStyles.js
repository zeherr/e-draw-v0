export const homeStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Montserrat:wght@300;400;600;700&display=swap');
  
  @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
  @keyframes glow { 0%, 100% { box-shadow: 0 0 20px rgba(212, 175, 55, 0.3); } 50% { box-shadow: 0 0 40px rgba(212, 175, 55, 0.6); } }
  @keyframes rotate { 0% { transform: rotate(0deg); opacity: 0.1; } 50% { opacity: 0.2; } 100% { transform: rotate(360deg); opacity: 0.1; } }
  @keyframes slideInLeft { from { opacity: 0; transform: translateX(-30px); } to { opacity: 1; transform: translateX(0); } }
  @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
  
  .register-container { min-height: 100vh; background: linear-gradient(135deg, #fcf8f1 0%, #f5eee0 100%); overflow: hidden; position: relative; display: flex; align-items: center; justify-content: center; padding: 20px; }
  .bg-animated { position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; overflow: hidden; }
  .bg-shape { position: absolute; border-radius: 50%; opacity: 0.08; mix-blend-mode: screen; }
  .shape1 { width: 400px; height: 400px; background: radial-gradient(circle, #d4af37 0%, transparent 70%); top: -100px; left: -100px; animation: float 6s ease-in-out infinite; }
  .shape2 { width: 300px; height: 300px; background: radial-gradient(circle, #d4af37 0%, transparent 70%); bottom: -50px; right: 10%; animation: float 8s ease-in-out infinite reverse; }
  .shape3 { width: 200px; height: 200px; background: radial-gradient(circle, #888 0%, transparent 70%); top: 50%; left: 50%; animation: rotate 20s linear infinite; }
  
  .main-card { width: 100%; max-width: 600px; position: relative; z-index: 10; border-radius: 12px; overflow: hidden; box-shadow: 0 25px 80px rgba(0, 0, 0, 0.3); }
  
  .header { background: linear-gradient(135deg, #f7eddd 0%, #efe0c6 100%); color: #2f2519; padding: 60px 40px; text-align: center; }
  .header-title { font-family: 'Cormorant Garamond', serif; font-size: 52px; font-weight: 600; letter-spacing: 3px; margin: 0; }
  .header-subtitle { font-family: 'Montserrat', sans-serif; font-size: 12px; font-weight: 300; letter-spacing: 3px; text-transform: uppercase; color: #8a795c; }
  
  .welcome-screen { text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 100px 40px; background: linear-gradient(135deg, #f7eddd 0%, #efe0c6 100%); }
  .welcome-title { font-family: 'Cormorant Garamond', serif; font-size: 72px; font-weight: 600; color: #2f2519; margin-bottom: 24px; letter-spacing: 5px; animation: slideDown 0.7s ease-out; }
  .welcome-desc { font-family: 'Montserrat', sans-serif; font-size: 13px; font-weight: 300; color: #7e6f55; margin-bottom: 60px; letter-spacing: 3px; text-transform: uppercase; line-height: 1.8; max-width: 350px; animation: slideDown 0.9s ease-out; }
  .enter-btn { font-family: 'Montserrat', sans-serif; padding: 20px 70px; background: #fffdf8; color: #2f2519; border: none; border-radius: 6px; font-size: 13px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; transition: all 0.3s ease; box-shadow: 0 15px 40px rgba(212, 175, 55, 0.22); animation: slideDown 1.1s ease-out; }
  .enter-btn:hover { transform: translateY(-4px); box-shadow: 0 20px 50px rgba(212, 175, 55, 0.5); }
  
  .content { padding: 60px 40px; background: white; animation: fadeIn 0.5s ease-out; }
  .form-title { font-family: 'Cormorant Garamond', serif; font-size: 40px; font-weight: 600; color: #1a1a1a; margin-bottom: 12px; letter-spacing: 3px; }
  .form-desc { font-family: 'Montserrat', sans-serif; font-size: 13px; font-weight: 300; color: #777; margin-bottom: 40px; line-height: 1.7; }
  .form-group { margin-bottom: 32px; }
  .form-label { font-family: 'Montserrat', sans-serif; display: block; font-size: 11px; font-weight: 700; color: #1a1a1a; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 12px; }
  .form-input { font-family: 'Montserrat', sans-serif; width: 100%; padding: 16px 18px; border: 2px solid #e8e8e8; border-radius: 6px; font-size: 14px; font-weight: 300; transition: all 0.3s ease; background: #fafafa; color: #333; }
  .form-input:focus { outline: none; border-color: #1a1a1a; box-shadow: 0 0 0 5px rgba(26, 26, 26, 0.08); background: white; }
  .form-input:disabled { background: #f0f0f0; color: #999; border-color: #ddd; cursor: not-allowed; }
  .submit-btn { font-family: 'Montserrat', sans-serif; width: 100%; padding: 18px; background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%); color: white; border: none; border-radius: 6px; font-size: 13px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; transition: all 0.3s ease; margin-top: 12px; box-shadow: 0 10px 30px rgba(26, 26, 26, 0.2); }
  .submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 15px 40px rgba(26, 26, 26, 0.3); }
  .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

  .success-state { text-align: center; padding: 60px 40px; animation: fadeIn 0.4s ease; }
  .success-icon { font-size: 56px; margin-bottom: 24px; animation: pulse 0.6s ease; }
  .success-title { font-family: 'Cormorant Garamond', serif; font-size: 36px; font-weight: 600; color: #1a1a1a; margin-bottom: 12px; letter-spacing: 2px; }
  .success-desc { font-family: 'Montserrat', sans-serif; font-size: 13px; font-weight: 300; color: #777; line-height: 1.8; }
  
  .footer { background: #f5f5f5; padding: 28px 40px; text-align: center; border-top: 1px solid #e8e8e8; }
  .footer-stat { font-family: 'Montserrat', sans-serif; font-size: 12px; font-weight: 400; color: #777; letter-spacing: 1px; }
  .footer-stat-number { font-family: 'Cormorant Garamond', serif; font-weight: 700; color: #1a1a1a; font-size: 24px; display: block; margin-top: 6px; }
  
  .message { font-family: 'Montserrat', sans-serif; padding: 16px 18px; border-radius: 6px; font-size: 12px; font-weight: 400; margin-bottom: 24px; animation: slideDown 0.3s ease; border-left: 4px solid; }
  .message.success { background: #f1f8f4; color: #1b5e20; border-left-color: #4caf50; }
  .message.error { background: #fef5f5; color: #c62828; border-left-color: #f44336; }
  
  @media (max-width: 600px) {
    .main-card { margin: 0 0; }
    .header { padding: 50px 25px; }
    .header-title { font-size: 40px; letter-spacing: 3px; }
    .header-subtitle { font-size: 11px; }
    .welcome-screen { padding: 60px 25px; }
    .welcome-title { font-size: 44px; }
    .welcome-desc { font-size: 12px; margin-bottom: 40px; }
    .enter-btn { padding: 16px 50px; font-size: 12px; }
    .content { padding: 40px 25px; }
    .form-title { font-size: 28px; }
    .success-state { padding: 40px 25px; }
  }
`;
