<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <title>Demande de devis reçue — GSD</title>
  <style>
    body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #f4f4f5; margin: 0; padding: 0; }
    .wrapper { max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.06); }
    .header { background: #1A1A1A; padding: 32px 40px; text-align: center; }
    .header .logo { color: #F28500; font-size: 22px; font-weight: 800; }
    .header .logo span { color: #ffffff; }
    .body { padding: 40px; }
    .body h1 { font-size: 22px; color: #1A1A1A; margin: 0 0 12px; }
    .body p { font-size: 15px; color: #555; line-height: 1.7; margin: 0 0 16px; }
    .info-box { background: #f9f9f9; border-left: 4px solid #F28500; border-radius: 8px; padding: 16px 20px; margin: 24px 0; }
    .info-box p { margin: 6px 0; font-size: 14px; color: #333; }
    .info-box strong { color: #1A1A1A; }
    .steps { counter-reset: step; margin: 24px 0; }
    .step { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 12px; }
    .step-num { background: #F28500; color: #fff; font-weight: 800; font-size: 13px; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .step-text { font-size: 14px; color: #555; padding-top: 4px; }
    .btn { display: inline-block; background: #F28500; color: #ffffff; text-decoration: none; font-weight: 700; padding: 14px 32px; border-radius: 50px; font-size: 14px; margin-top: 8px; }
    .footer { background: #f4f4f5; padding: 24px 40px; text-align: center; font-size: 12px; color: #999; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <div class="logo">Graphic Side <span>Designer</span></div>
    </div>
    <div class="body">
      <h1>Bonjour {{ $devis->name }},</h1>
      <p>Votre demande de devis a bien été reçue. Nous l'analysons et vous enverrons une offre personnalisée dans les <strong>24 heures</strong>.</p>

      <div class="info-box">
        <p><strong>Service :</strong> {{ $devis->service }}</p>
        @if($devis->budget)
        <p><strong>Budget :</strong> {{ $devis->budget }}</p>
        @endif
        @if($devis->company)
        <p><strong>Entreprise :</strong> {{ $devis->company }}</p>
        @endif
        <p><strong>Description :</strong> {{ $devis->description }}</p>
      </div>

      <p>Voici ce qui se passe ensuite :</p>
      <div class="steps">
        <div class="step"><div class="step-num">1</div><div class="step-text">Notre équipe analyse votre demande</div></div>
        <div class="step"><div class="step-num">2</div><div class="step-text">Nous préparons une offre adaptée à votre budget</div></div>
        <div class="step"><div class="step-num">3</div><div class="step-text">Vous recevez votre devis personnalisé sous 24h</div></div>
      </div>

      <a href="{{ env('FRONTEND_URL') }}/realisations" class="btn">Voir nos réalisations</a>
    </div>
    <div class="footer">
      &copy; {{ date('Y') }} Graphic Side Designer — Libreville, Gabon<br/>
      <a href="mailto:contact@gsd.com" style="color:#F28500;">contact@gsd.com</a>
    </div>
  </div>
</body>
</html>
