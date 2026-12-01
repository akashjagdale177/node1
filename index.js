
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
  <title>Node1 CI/CD Dashboard</title>

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      font-family: Arial, sans-serif;
      background: #f1f5f9;
      color: #1e293b;
    }

    header {
      background: #111827;
      color: white;
      padding: 30px 15px;
      text-align: center;
    }

    header h1 {
      margin: 0 0 10px;
    }

    .container {
      max-width: 1000px;
      margin: 40px auto;
      padding: 20px;
    }

    .success {
      text-align: center;
      background: #dbeafe;
      padding: 35px 15px;
      border-radius: 16px;
    }

    .success h2 {
      color: #15803d;
      font-size: 32px;
    }

    .pipeline {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
      flex-wrap: wrap;
      margin: 35px 0;
    }

    .card {
      flex: 1;
      min-width: 150px;
      background: white;
      text-align: center;
      padding: 25px 15px;
      border-radius: 14px;
      box-shadow: 0 4px 12px #00000010;
    }

    .card .icon {
      font-size: 45px;
    }

    .card p {
      color: #64748b;
    }

    .arrow {
      color: #16a34a;
      font-size: 26px;
      font-weight: bold;
    }

    .info {
      background: white;
      padding: 25px;
      border-radius: 14px;
      margin-top: 25px;
    }

    .info p {
      padding: 10px 0;
      border-bottom: 1px solid #e2e8f0;
    }

    .banner {
      margin-top: 30px;
      padding: 20px;
      text-align: center;
      color: white;
      background: #2563eb;
      border-radius: 50px;
      font-weight: bold;
    }

    footer {
      text-align: center;
      color: #64748b;
      padding: 25px;
    }

    @media (max-width: 600px) {
      .pipeline {
        flex-direction: column;
      }

      .card {
        width: 100%;
      }

      .arrow {
        transform: rotate(90deg);
      }

      .success h2 {
        font-size: 24px;
      }
    }
  </style>
</head>

<body>

  <header>
    <h1>🚀 Node.js CI/CD Deployment</h1>
    <p>GitHub Actions | Docker Hub | AWS EC2</p>
  </header>

  <main class="container">

    <section class="success">
      <h2>✅ Deployment Successful!</h2>
      <p>Your application is running on AWS EC2</p>
    </section>

    <section class="pipeline">

      <div class="card">
        <div class="icon">🐙</div>
        <h3>GitHub</h3>
        <p>Code Push</p>
      </div>

      <div class="arrow">➜</div>

      <div class="card">
        <div class="icon">⚙️</div>
        <h3>GitHub Actions</h3>
        <p>Build & Deploy</p>
      </div>

      <div class="arrow">➜</div>

      <div class="card">
        <div class="icon">🐳</div>
        <h3>Docker Hub</h3>
        <p>Image Push</p>
      </div>

      <div class="arrow">➜</div>

      <div class="card">
        <div class="icon">☁️</div>
        <h3>AWS EC2</h3>
        <p>Container Running</p>
      </div>

    </section>

    <section class="info">
      <h2>Application Information</h2>
      <p><strong>Status:</strong> 🟢 Running</p>
      <p><strong>Application:</strong> Node.js + Express</p>
      <p><strong>Application Port:</strong> 3000</p>
      <p><strong>Automation:</strong> GitHub Actions</p>
      <p><strong>Container:</strong> Docker</p>
      <p><strong>Registry:</strong> Docker Hub</p>
      <p><strong>Infrastructure:</strong> AWS EC2</p>
    </section>

    <div class="banner">
      ❤️ Hello World! Deployed by GitHub Actions. 🚀
    </div>

  </main>

  <footer>
    Node1 Project | Automated CI/CD Pipeline
  </footer>

</body>
</html>
  `);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Node1 application running on port ${port}`);
});
