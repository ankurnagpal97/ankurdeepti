# Connect the RSVP form to a Google Sheet (about 5 minutes)

1. Go to https://sheets.new and name the sheet, for example **Ankur & Deepti · RSVPs**.
2. In the sheet: **Extensions → Apps Script**. Delete what's there, paste everything from `Code.gs`, and click **Save**.
3. Click **Deploy → New deployment**. Click the gear next to "Select type" and choose **Web app**.
   - Description: `RSVP`
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, then **Authorize access** and allow it with your Google account.
   (Google may warn that the app isn't verified: click **Advanced → Go to … (unsafe)**. It's your own script.)
5. Copy the **Web app URL** (it ends in `/exec`). Open it in a browser: it should say *RSVP endpoint is live.*
6. Paste the URL into `shared/data.js`:

   ```js
   rsvpEndpoint: "https://script.google.com/macros/s/……/exec",
   ```

7. Submit a test RSVP from the site. A row appears in the **RSVPs** tab within a few seconds.

Each row has: time received, name, phone, attending, number of guests, the events they picked, their message,
and which of the five designs they used.

**If you change `Code.gs` later:** Deploy → Manage deployments → edit (pencil) → Version: *New version* → Deploy.
The URL stays the same.
