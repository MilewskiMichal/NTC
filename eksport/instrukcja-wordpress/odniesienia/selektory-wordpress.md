# Ekrany panelu WordPress i selektory

Adresy i selektory dla WordPressa 6.x-7.x z polskim panelem. Rdzeń WordPressa zmienia je rzadko, ale edytor bloków zmienia klasy prawie w każdej wersji. Przed sesją zrzutów sprawdź każdy selektor w narzędziach deweloperskich przeglądarki albo krótkim skryptem (`await z.strona.locator(sel).count()`).

Gdy klasa jest niepewna, wskazuj po roli i napisie: `z.strona.getByRole('button', { name: /^(Zapisz|Aktualizuj|Opublikuj)$/ })`. Napisy zależą od języka panelu i wersji, więc dawaj alternatywy w wyrażeniu regularnym.

## Logowanie i kokpit

| Ekran | Adres | Selektory |
|---|---|---|
| Logowanie | `/wp-login.php` | `#login` (cała ramka), `#loginform`, `#user_login`, `#user_pass`, `#rememberme`, `#wp-submit`, `#nav a` (Nie pamiętasz hasła?), błąd: `#login_error` |
| Kokpit | `/wp-admin/` | pasek górny `#wpadminbar`, menu `#adminmenu`, pozycje `#menu-dashboard`, `#menu-posts`, `#menu-media`, `#menu-pages`, `#menu-comments`, `#menu-appearance`, `#menu-plugins`, `#menu-users`, `#menu-tools`, `#menu-settings`; własne typy treści: `#menu-posts-{typ}`; zwijanie menu `#collapse-button` |
| Pasek na stronie publicznej | dowolna strona po zalogowaniu | `#wpadminbar`, `#wp-admin-bar-edit` (Edytuj stronę), `#wp-admin-bar-site-name` |

## Strony, wpisy i własne typy treści

| Ekran | Adres | Selektory |
|---|---|---|
| Lista stron | `/wp-admin/edit.php?post_type=page` | przycisk dodawania `.page-title-action`, tabela `.wp-list-table`, wiersze `#the-list tr`, tytuł `.row-title`, akcje wiersza `.row-actions` (`.edit a`, `.inline button`, `.trash a`, `.view a`), filtry statusu `.subsubsub` (`.trash a` = Kosz), szukaj `#post-search-input` |
| Lista wpisów | `/wp-admin/edit.php` | jak wyżej; filtr kategorii `#cat`, przycisk Przefiltruj `#post-query-submit`, kolumna autora `.column-author` |
| Własny typ treści | `/wp-admin/edit.php?post_type={typ}` | jak wyżej; filtry taksonomii mają nazwy zależne od motywu (sprawdź `select` w `.tablenav.top`) |
| Kosz | `/wp-admin/edit.php?post_status=trash&post_type=page` | `.row-actions .untrash a` (Przywróć), `.row-actions .delete a` (Usuń na zawsze), `#delete_all` (Opróżnij kosz) |
| Kategorie wpisów | `/wp-admin/edit-tags.php?taxonomy=category` | formularz `#addtag`, `#tag-name`, `#tag-slug`, `#parent`, `#submit`; tabela `#the-list` |
| Taksonomia własna | `/wp-admin/edit-tags.php?taxonomy={tax}&post_type={typ}` | jak wyżej |
| Wersje (rewizje) | `/wp-admin/revision.php?revision={id}` | suwak `.revisions-controls`, porównanie `.revisions-diff`, przycisk `.restore-revision` (Przywróć tę wersję) |

## Edytor bloków

Adres: `/wp-admin/post.php?post={id}&action=edit`, nowa strona: `/wp-admin/post-new.php?post_type=page`. Czekaj na `iframe[name="editor-canvas"]`, potem jeszcze 1-2 sekundy na wczytanie bloków.

| Element | Gdzie | Selektor |
|---|---|---|
| Ramka z treścią | strona | `iframe[name="editor-canvas"]` → `z.ramka()` |
| Tytuł strony | w ramce | `.editor-post-title__input` (h1) |
| Bloki | w ramce | `.wp-block`, konkretny typ: `[data-type="core/paragraph"]`, `[data-type="core/image"]`, `[data-type="core/buttons"]`; własne bloki motywu: `[data-type="motyw/nazwa"]` |
| Zapisz / Opublikuj | strona | `getByRole('button', { name: /^(Zapisz\|Aktualizuj\|Opublikuj)$/ })`; klasa `.editor-post-publish-button` |
| Pasek górny edytora | strona | `.editor-header` (starsze wersje: `.edit-post-header`) |
| Panel ustawień po prawej | strona | `.interface-complementary-area`, przełącznik `getByRole('button', { name: 'Ustawienia' })` |
| Obrazek wyróżniający | panel ustawień | `.editor-post-featured-image` |
| Wersje w panelu | panel ustawień | `.editor-post-last-revision__title` albo `getByRole('link', { name: /Wersje/ })` |
| Pasek narzędzi bloku | nad zaznaczonym blokiem | `.block-editor-block-toolbar` |
| Okno powitalne | strona | `.components-modal__frame`, zamknij: `getByRole('button', { name: /Zamknij/ })` |

Zaznaczenie bloku do zrzutu: `await z.ramka().locator('[data-type="core/heading"]').first().click()`. Klik nie zmienia treści, ale potrafi przewinąć ramkę: przewiń dopiero po kliknięciu.

## Media

| Ekran | Adres | Selektory |
|---|---|---|
| Biblioteka (siatka) | `/wp-admin/upload.php?mode=grid` | `.attachments-browser`, kafelki `.attachments .attachment`, dodawanie `.page-title-action`, szukaj `#media-search-input`, filtry `#media-attachment-filters`, `#media-attachment-date-filters` |
| Biblioteka (lista) | `/wp-admin/upload.php?mode=list` | `.wp-list-table`, `#the-list tr` |
| Szczegóły pliku | `/wp-admin/upload.php?item={id}` | okno `.media-modal`, tekst alternatywny `#attachment-details-two-column-alt-text`, tytuł `#attachment-details-two-column-title`, adres pliku `#attachment-details-two-column-copy-link`, usuwanie `.delete-attachment` |

## Wygląd

| Ekran | Adres | Selektory |
|---|---|---|
| Motywy | `/wp-admin/themes.php` | `.theme-browser`, aktywny `.theme.active` |
| Dostosuj | `/wp-admin/customize.php` | panel `#customize-controls`, lista sekcji `#customize-theme-controls`, sekcja: `#accordion-section-{id} .accordion-section-title` (np. `title_tagline` = Tożsamość witryny, `static_front_page`), panel menu `#accordion-panel-nav_menus`, Opublikuj `#save`, zamknij `.customize-controls-close`, podgląd `#customize-preview iframe`; czekaj do 60 s |
| Menu (motyw klasyczny) | `/wp-admin/nav-menus.php` | wybór menu `#select-menu-to-edit`, pozycje `#menu-to-edit li.menu-item`, rozwinięcie pozycji `.item-edit`, etykieta `.edit-menu-item-title`, zapis `#save_menu_footer` / `#save_menu_header`, dodawanie stron `#add-page`; położenia: `/wp-admin/nav-menus.php?action=locations` |
| Edytor witryny (motyw blokowy) | `/wp-admin/site-editor.php` | nawigacja: `?p=/navigation` (starsze wersje `?path=/navigation`); treść też w `iframe[name="editor-canvas"]` |
| Widżety | `/wp-admin/widgets.php` | edytor blokowy widżetów, obszary `.block-editor-block-list__layout` |

## Wtyczki i aktualizacje

| Ekran | Adres | Selektory |
|---|---|---|
| Wtyczki | `/wp-admin/plugins.php` | tabela `.wp-list-table.plugins`, wiersz wtyczki `#the-list tr[data-slug="{slug}"]`, nazwa `.plugin-title strong`, wiersz z dostępną aktualizacją `tr.plugin-update-tr`, link aktualizacji `a.update-link`, kolumna automatycznych aktualizacji `.column-auto-updates`, przełącznik `.toggle-auto-update`, dodawanie `.page-title-action` |
| Aktualizacje | `/wp-admin/update-core.php` | WordPress: `#upgrade` (przycisk aktualizacji rdzenia), wtyczki: `#upgrade-plugins-table`, zaznacz wszystkie `#plugins-select-all`, motywy: `#upgrade-themes-table`, tłumaczenia: `form[name="upgrade-translations"]` |
| Zdrowie witryny | `/wp-admin/site-health.php` | `.health-check-body`, wynik `.site-health-progress` |

## Użytkownicy i ustawienia

| Ekran | Adres | Selektory |
|---|---|---|
| Użytkownicy | `/wp-admin/users.php` | kolumny `.column-username`, `.column-name`, `.column-email`, `.column-role`, dodawanie `.page-title-action` |
| Nowy użytkownik | `/wp-admin/user-new.php` | formularz `#createuser`, `#user_login`, `#email`, `#first_name`, `#last_name`, hasło `.wp-generate-pw`, `#send_user_notification`, `#role`, `#createusersub` |
| Profil | `/wp-admin/profile.php` | `#your-profile`, język `#locale`, nowe hasło `.wp-generate-pw`, `#pass1`, zapis `#submit`, hasła aplikacji `#application-passwords-section` |
| Ustawienia ogólne | `/wp-admin/options-general.php` | `#blogname`, `#blogdescription`, `#siteurl` i `#home` (zmiana psuje stronę, opisuj tylko z ostrzeżeniem), `#admin_email`, `#timezone_string` |
| Czytanie | `/wp-admin/options-reading.php` | strona główna `#page_on_front`, wpisy `#page_for_posts`, widoczność dla wyszukiwarek `#blog_public` |

## Popularne wtyczki (sprawdź przed użyciem)

Adresy ekranów są stabilne, selektory przycisków zmieniają się z wersjami. Wskazuj przyciski po napisie.

| Wtyczka | Ekran |
|---|---|
| WPvivid Backup | `/wp-admin/admin.php?page=WPvivid` (kopia na żądanie, harmonogram w zakładce Schedule) |
| UpdraftPlus | `/wp-admin/options-general.php?page=updraftplus` |
| LiteSpeed Cache | czyszczenie z paska: `#wp-admin-bar-litespeed-menu`; ekran `/wp-admin/admin.php?page=litespeed-toolbox` |
| WP Rocket | `/wp-admin/options-general.php?page=wprocket`; czyszczenie z paska `#wp-admin-bar-wp-rocket` |
| Yoast SEO | `/wp-admin/admin.php?page=wpseo_dashboard`; w edytorze panel Yoast w ustawieniach dokumentu |
| Contact Form 7 | `/wp-admin/admin.php?page=wpcf7` |
| WooCommerce | produkty `/wp-admin/edit.php?post_type=product`, zamówienia `/wp-admin/admin.php?page=wc-orders` (starsze sklepy: `/wp-admin/edit.php?post_type=shop_order`) |
| Polylang | języki `/wp-admin/admin.php?page=mlang`, tłumaczenia napisów `/wp-admin/admin.php?page=mlang_strings` |
| WPML | `/wp-admin/admin.php?page=sitepress-multilingual-cms/menu/languages.php` |
