<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Message reçu — GSD</title>
  <style>
    body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #f4f4f5; margin: 0; padding: 0; }
    .wrapper { max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.06); }
    .header { background: #1A1A1A; padding: 32px 40px; text-align: center; }
    .header .logo { color: #F28500; font-size: 22px; font-weight: 800; letter-spacing: 1px; }
    .header .logo span { color: #ffffff; }
    .body { padding: 40px; }
    .body h1 { font-size: 22px; color: #1A1A1A; margin: 0 0 12px; }
    .body p { font-size: 15px; color: #555; line-height: 1.7; margin: 0 0 16px; }
    .info-box { background: #f9f9f9; border-left: 4px solid #F28500; border-radius: 8px; padding: 16px 20px; margin: 24px 0; }
    .info-box p { margin: 4px 0; font-size: 14px; color: #333; }
    .info-box strong { color: #1A1A1A; }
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
      <h1>Bonjour {{ $contact->name }},</h1>
      <p>Nous avons bien reçu votre message et nous vous en remercions. Notre équipe vous répondra dans les <strong>24 heures</strong>.</p>

      <div class="info-box">
        <p><strong>Sujet :</strong> {{ $contact->subject }}</p>
        <p><strong>Message :</strong> {{ $contact->message }}</p>
      </div>

      <p>En attendant, n'hésitez pas à consulter nos services ou à nous joindre directement via WhatsApp.</p>
      <a href="{{ env('FRONTEND_URL') }}/services" class="btn">Voir nos services</a>
    </div>
    <div class="footer">
      &copy; {{ date('Y') }} Graphic Side Designer — Libreville, Gabon<br/>
      <a href="mailto:contact@gsd.com" style="color:#F28500;">contact@gsd.com</a>
    </div>
  </div>
</body>
</html>
