LocalBiz - Client/Admin Sample Project
---------------------------------------
How it works (client-side demo, no server):
- Businesses are stored in browser localStorage under key 'localbiz_businesses'.
- Admin credentials (demo): username = admin, password = admin123
- Admin login stores a session flag (sessionStorage) and opens dashboard.
- From Admin Dashboard you can Add / Edit / Delete businesses; changes reflect on the Client page (same browser).

Files:
- client/index.html
- client/css/style.css
- client/js/app.js
- admin/login.html
- admin/dashboard.html
- admin/css/style.css
- admin/js/admin.js

To use:
1. Unzip the folder.
2. Open client/index.html to view public page.
3. To manage, click Admin -> login with admin/admin123 -> dashboard.html
4. Add/edit/delete businesses; changes are saved in your browser.

Note:
- This is a front-end only demo suitable for a college project submission.
- For real projects, implement server-side auth and a real database.
