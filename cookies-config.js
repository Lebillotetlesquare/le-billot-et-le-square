window.tarteaucitronForceLanguage = "fr";

// Conservation du choix de consentement pendant 180 jours.
window.tarteaucitronForceExpire = 180;
window.tarteaucitronExpireInDay = true;

tarteaucitron.init({
  privacyUrl: "/confidentialite.html",
  hashtag: "#gestion-cookies",
  cookieName: "tarteaucitron",
  orientation: "bottom",

  highPrivacy: true,
  serviceDefaultState: "wait",
  AcceptAllCta: true,
  DenyAllCta: true,

  showAlertSmall: false,
  cookieslist: false,
  showIcon: true,
  iconPosition: "BottomRight",

  // Aucun chargement de GA4 avant le consentement.
  googleConsentMode: false,
  softConsentMode: true
});

// Identifiant de mesure du site Le Billot & Le Square.
tarteaucitron.user.gtagUa = "G-L835XZ7YPY";

// Arrêt du suivi lorsque le visiteur retire son consentement.
document.addEventListener("gtag_disallowed", function () {
  if (tarteaucitron.launch.gtag === true) {
    window["ga-disable-" + tarteaucitron.user.gtagUa] = true;
    window.location.reload();
  }
});

// GA4 sera chargé par tarteaucitron après acceptation.
(tarteaucitron.job = tarteaucitron.job || []).push("gtag");
