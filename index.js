```javascript
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Node.js CI/CD Deployment</title>

      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: Arial, Helvetica, sans-serif;
          background: #f4f7fb;
          color: #172033;
        }

        header {
          background: #111827;
          color: white;
          text-align: center;
          padding: 28px 15px;
        }

        header h1 {
          font-size: 30px;
          margin-bottom: 10px;
        }

        header p {
          color: #b8c5d6;
        }

        .container {
          max-width: 1050px;
          margin: 40px auto;
          padding: 20px;
        }

        .success {
          text-align: center;
          padding: 40px 20px;
          border-radius: 18px;
          background: linear-gradient(135deg, #dbeafe, #eff6ff);
          margin-bottom: 35px;
        }

        .success .check {
          font-size: 65px;
          color: #16a34a;
        }

        .success h2 {
          font-size: 32px;
          margin: 15px 0;
        }

        .success p {
          color: #475569;
          font-size: 18px;
        }

        .pipeline {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          flex-wrap: wrap;
          margin: 40px 0;
        }

        .stage {
          flex: 1;
          min-width: 150px;
          background: white;
          padding: 25px 15px;
          text-align: center;
          border-radius: 15px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.06);
          border: 1px solid #e5eaf1;
        }

        .stage .icon {
          font-size: 45px;
          margin-bottom: 12px;
        }

        .stage h3 {
          margin-bottom: 8px;
        }

        .stage p {
          color: #64748b;
          font-size: 14px;
        }

        .arrow {
          font-size: 28px;
          color: #16a34a;
          font-weight: bold;
        }

        .info {
          background: white;
          padding: 25px;
          border: 1px solid #e2e8f0;
          border-radius: 15px;
          margin-top: 35px;
        }

        .info h3 {
          margin-bottom: 20px;
        }

        .info p {
          margin: 13px 0;
          color: #334155;
        }

        .status {
          color: #16a34a;
          font-weight: bold;
        }

        .banner {
          background: #2563eb;
          color: white;
          text-align: center;
          padding: 20px;
          margin: 30px auto;
          max-width: 650px;
          border-radius: 50px;
          font-size: 17px;
        }

        footer {
          text-align: center;
          padding: 25px;
          color: #64748b;
        }

        @media (max-width: 700px) {
          header h1 {
            font-size: 23px;
          }

          .pipeline {
            flex-direction: column;
          }

          .stage {
            width: 100%;
          }

          .arrow {
            transform: rotate(90deg);
          }

          .success h2 {
            font-size: 25px;
          }
        }
      </style>
    </head>

    <body>

      <header>
        <h1>🚀 Node.js CI/CD Deployment</h1>
        <p>Powered by GitHub Actions • Docker Hub • AWS EC2</p>
      </header>

      <div class="container">

        <section class="success">
          <div class="check">✔</div>
          <h2>Deployment Successful!</h2>
          <p>Your application is running on AWS EC2</p>
        </section>

        <section class="pipeline">

          <div class="stage">
            <div class="icon">🐙</div>
            <h3>GitHub</h3>
            <p>Code Push</p>
          </div>

          <div class="arrow">➜</div>

         