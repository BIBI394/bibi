<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <title>Nouvelle demande de devis — GSD</title>
  <style>
    body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #f4f4f5; margin: 0; padding: 0; }
    .wrapper { max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.06); }
    .header { background: #1A1A1A; padding: 32px 40px; }
    .header .logo { color: #F28500; font-size: 22px; font-weight: 800; }
    .header .logo span { color: #ffffff; }
    .header .badge { display: inline-block; background: #F28500; color: #fff; font-size: 11px; font-weight: 700; padding: 4px 12px; border-radius: 50px; margin-top: 8px; letter-spacing: 1px; text-transform: uppercase; }
    .body { padding: 40px; }
    .body h1 { font-size: 20px; color: #1A1A1A; margin: 0 0 20px; }
    .field { margin-bottom: 16px; }
    .field label { display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #999; margin-bottom: 4px; }
    .field p { font-size: 15px; color: #1A1A1A; margin: 0; background: #f9f9f9; padding: 12px 16px; border-radius: 8px; line-height: 1.6; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .footer { background: #f4f4f5; padding: 24px 40px; text-align: center; font-size: 12px; color: #999; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <div class="logo">Graphic Side <span>Designer</span></div>
      <div class="badge">Nouvelle demande de devis</div>
    </div>
    <div class="body">
      <h1>Nouvelle demande reçue</h1>

      <div class="grid">
        <div class="field">
          <label>Nom</label>
          <p>{{ $devis->name }}</p>
        </div>
        <div class="field">
          <label>Email</label>
          <p><a href="mailto:{{ $devis->email }}" style="color:#F28500;">{{ $devis->email }}</a></p>
        </div>
        @if($devis->phone)
        <div class="field">
          <label>Téléphone</label>
          <p>{{ $devis->phone }}</p>
        </div>
        @endif
        @if($devis->company)
        <div class="field">
          <label>Entreprise</label>
          <p>{{ $devis->company }}</p>
        </div>
        @endif
        <div class="field">
          <label>Service</label>
          <p>{{ $devis->service }}</p>
        </div>
        @if($devis->budget)
        <div class="field">
          <label>Budget</label>
          <p>{{ $devis->budget }}</p>
        </div>
        @endif
      </div>

      <div class="field">
        <label>Description du projet</label>
        <p>{{ $devis->description }}</p>
      </div>
    </div>
    <div class="footer">
      Reçu le {{ now()->format('d/m/Y à H:i') }} — GSD Admin
    </div>
  </div>
</body>
</html>
