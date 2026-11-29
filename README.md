# Navoka PWA — prototyp 0.1.0

Mobilna aplikacja webowa przygotowana z myślą o iPhonie i Microsoft Edge.

## Co zawiera
- responsywny interfejs: Start, Rachunki, Historia, Przelew, Karty, Ustawienia;
- manifest PWA i service worker;
- demonstracyjne widoki dla Vivid Money i Sparkasse;
- bezpieczne blokady: brak wysyłania przelewów, brak udawanych sald i brak przechowywania haseł/tokenów.

## Ważne: integracja bankowa nie jest jeszcze aktywna
Znany z wcześniejszej konfiguracji endpoint Navoka: `https://mcp.navoka.com`, transport Streamable HTTP, OAuth 2.1 z PKCE. Wcześniej deklarowane narzędzia obejmowały `get_balance`, `create_transfer` i `get_payment_status`, ale ich dostępność i schematy nie zostały potwierdzone w działającej sesji. Ten prototyp nie wywołuje tych narzędzi i nie wysyła żadnych operacji.

Aby uruchomić prawdziwą integrację, backend Navoka musi udostępnić bezpieczny interfejs webowy/BFF lub oficjalny flow OAuth dla aplikacji publicznej. Nie umieszczaj client secret, tokenów bankowych ani kluczy prywatnych w plikach frontendu. Przelew wymaga podglądu danych, potwierdzenia użytkownika i autoryzacji wymaganej przez bank.

## Publikacja
Wgraj zawartość katalogu na hosting obsługujący HTTPS i pliki statyczne. Po publikacji otwórz adres w Microsoft Edge na iPhonie. Obsługa instalacji PWA i dodania do ekranu początkowego zależy od wersji iOS/Edge; można też korzystać z aplikacji bez instalowania.

## Następny etap techniczny
1. Potwierdzić kontrakt API Navoka i obsługę OAuth 2.1 PKCE dla aplikacji webowej.
2. Dodać backend pośredniczący (BFF), walidację sesji, CSRF/state/nonce i bezpieczne przechowywanie tokenów po stronie serwera.
3. Podłączyć tylko potwierdzone narzędzia odczytu.
4. Dodać transfer dopiero po testach i przepływie autoryzacji bankowej.
