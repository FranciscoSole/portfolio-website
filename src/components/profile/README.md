# Perfil y contacto

- [Intro.tsx](Intro.tsx) presenta el perfil, los años de experiencia, la descarga opcional y el diagrama.
- [experience.ts](experience.ts) busca el primer empleo por fecha de inicio y cuenta los aniversarios cumplidos en la zona horaria del perfil. Si la zona falta o es inválida, usa UTC. [ExperienceYears.tsx](ExperienceYears.tsx) muestra el resultado a partir del primer aniversario.
- [useNow.ts](useNow.ts) actualiza la hora cada segundo para [Clock.tsx](Clock.tsx) y cada minuto para los años de experiencia. El reloj se oculta si la zona horaria es inválida.
- [links.ts](links.ts) deriva los canales visibles del perfil. Agrupa correo y LinkedIn como vías de contacto. La presentación reúne ambos perfiles sociales y es el único lugar donde se muestra GitHub.
- [SocialLinks.tsx](SocialLinks.tsx) dibuja los enlaces tanto en la presentación como en el bloque de contacto.
- [Contact.tsx](Contact.tsx) compone el pie. [Email.tsx](Email.tsx) gestiona el portapapeles y selecciona la dirección cuando el navegador impide copiarla. El mensaje de confirmación se muestra en el espacio bajo el correo para mantener estable el pie.

Los estilos de [presentación](profile.css) y [contacto](contact.css) se mantienen por separado.
