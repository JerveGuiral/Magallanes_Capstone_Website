# Admin Guide: Managing the Magallanes Website and Magi

This guide is for the LGU staff who keep the Magallanes municipal website up to date. It covers signing in,
posting and removing content, and teaching Magi, the website's chatbot, to answer residents' questions.

You do not need any technical knowledge to follow it. Everything is done from the **Admin Portal** in a web
browser, on a computer or a phone.

## Contents

1. [Before you start](#1-before-you-start)
2. [Signing in and passwords](#2-signing-in-and-passwords)
3. [Finding your way around](#3-finding-your-way-around)
4. [Demo: Post a news announcement](#4-demo-post-a-news-announcement)
5. [Demo: Edit, hide or delete a post](#5-demo-edit-hide-or-delete-a-post)
6. [Citizen's Services and Downloadable Forms](#6-citizens-services-and-downloadable-forms)
7. [Officials, Offices and Barangays](#7-officials-offices-and-barangays)
8. [Transparency Seal and Bids & Awards](#8-transparency-seal-and-bids--awards)
9. [Messages from residents](#9-messages-from-residents)
10. [How Magi knows what to answer](#10-how-magi-knows-what-to-answer)
11. [Demo: See what residents ask Magi](#11-demo-see-what-residents-ask-magi)
12. [Demo: Train Magi on a question it missed](#12-demo-train-magi-on-a-question-it-missed)
13. [Demo: Add a new topic or change one of Magi's answers](#13-demo-add-a-new-topic-or-change-one-of-magis-answers)
14. [Good practices](#14-good-practices)
15. [When something goes wrong](#15-when-something-goes-wrong)

---

## 1. Before you start

- **The Admin Portal** is at the website's address followed by `/admin`:
  - now: **https://magallanes-lgu.vercel.app/admin**
  - once the LGU moves the site to its own domain: `https://<the LGU's domain>/admin`
- **Your account.** Each staff member gets their own email and password from the LGU. Do not share an account:
  the system records who trained Magi, and a shared password cannot be taken back when someone leaves.
- **Changes go live at once.** When you press Save or Publish, the public website changes immediately. Magi
  uses the new information within **30 seconds**.
- **Automatic sign-out.** After **30 minutes** with no activity, the portal signs you out. Anything typed in a form
  that was not saved is lost, so save long posts before you step away.

## 2. Signing in and passwords

### Sign in

1. Open the Admin Portal address.
2. Type your **Email address** and **Password**.
3. Press **Sign in**. The Dashboard opens.

If the password box says **Caps Lock is on**, turn Caps Lock off and type the password again.

### Forgot your password

1. On the sign-in page, press **Forgot password?**
2. Type the email you sign in with and press **Send reset link**.
3. Open the email and click the link. It opens **Set a new password**.
4. Type a new password: at least 8 characters, with at least one letter and one number.
5. Press **Save new password**, then sign in with it.

### Change your password

1. In the sidebar, open **Account Settings**.
2. Type the new password in **New Password** and again in **Confirm New Password**.
3. Press **Save New Password**.

### Add or remove a staff account

Staff accounts are not managed from the Admin Portal. Ask the LGU's IT person to add or remove them in Supabase,
under **Authentication → Users** (**Add user** to add someone; delete the user when they leave the office).

## 3. Finding your way around

The sidebar on the left groups the sections by what you are trying to do. On a phone, open it with the menu
button at the top.

| Group | Section | What it changes on the public website |
|---|---|---|
| Overview | **Dashboard** | Nothing. It shows counts: published news, unread messages, open bids and services. |
| Content | **News & Updates** | The News page and the news on the Home page |
| | **Citizen's Services** | The Services page: requirements, fees and processing time of each service |
| | **Downloadable Forms** | The forms residents can download |
| Directory | **Barangays** | The Barangays page |
| | **Municipal Officials** | The Officials page |
| | **Offices Directory** | The Offices page: office heads, rooms, phones and hours |
| Governance | **Transparency Seal** | The Transparency page: budget, procurement plan, SALN and other reports |
| | **Bids & Awards** | The Bids & Awards page |
| Engagement | **Chat Logs** | Nothing. It lists conversations with Magi. |
| | **Chatbot Reports** | Nothing. It shows what residents ask Magi and lets you **train** Magi. |
| | **Messages Inbox** | Nothing. It holds concerns sent through the website's **Report a Concern** page. |
| | **Chatbot Responses** | Magi's answers |
| System | **Account Settings** | Your own password |

Every list works the same way:

- The button at the top right **adds** a new item.
- On each row, the **pencil** icon **edits** the item and the **trash** icon **deletes** it.
- The search box and filters above the list help you find an item.
- Fields marked with a red **\*** must be filled in before you can save.

## 4. Demo: Post a news announcement

*Example: the Municipal Health Office announces a free anti-rabies vaccination.*

1. In the sidebar, open **News & Updates**.
2. Press **Post Announcement**. The **Create News Announcement** form opens.
3. Fill in:
   - **Title \***: `Free anti-rabies vaccination on March 3`
   - **Category**: choose one:
     - **General Update** for ordinary news
     - **MDRRMO / Public Advisory** for weather, disaster and safety advisories
     - **Official Event / Program** for events and programs
   - **Publish Status**: **Published (Public)** shows it on the website now. **Draft** saves it without
     showing it, so you can finish it later.
   - **Photo** (optional): press **Click to select file to upload** and choose a picture. It appears at the top of
     the news card.
   - **Body Content \***: the full text, in the language you normally write in.
4. Optional but recommended for advisories: press **+ Add Bisaya version** and fill in **Title (Bisaya)** and
   **Body (Bisaya)**. When a resident asks Magi in Bisaya, Magi shows this version. If you leave it blank, Magi shows
   the main text.
5. Press **Publish Announcement**.
6. Check it: open the website's News page. The post is at the top. Then ask Magi *"Unsay latest news?"*. After
   about 30 seconds it includes the new post.

## 5. Demo: Edit, hide or delete a post

All of these start in **News & Updates**. Find the post with the search box, or with the category and status
filters.

**Edit a post**

1. Press the **pencil** icon on the post's row. The **Edit News Announcement** form opens.
2. Change what you need.
3. Press **Update Announcement**.

**Hide a post without deleting it**

- Press the post's **Status** badge (**Published** or **Draft**) in the list. Each press switches the post
  between the two.
- A **Draft** post disappears from the website and from Magi's answers, but stays in the Admin Portal. You can
  publish it again later.

**Delete a post**

1. Press the **trash** icon on the post's row.
2. A box asks *"Are you sure you want to delete this announcement? This action cannot be undone."*
3. Press **Delete**.

> A deleted post cannot be brought back. If you might need it again, change it to **Draft** instead.

The other sections follow the same steps. Only the button names change, for example **Update Office** or
**Save Changes**.

## 6. Citizen's Services and Downloadable Forms

### Citizen's Services

These are the services listed on the Services page, following the Citizen's Charter. Magi uses them to answer
questions such as *"Unsa ang requirements sa business permit?"*

1. Open **Citizen's Services** and press **Add Service**. To change an existing service, press its **pencil** icon.
2. Fill in:
   - **Service Name (English) \*** and **Service Name (Bisaya Translation)**
   - **Office In-Charge**
   - **Fee / Assessment**
   - **Processing Time**
   - **Required Documents (English) \*** and **Required Documents (Bisaya Translation)**
3. Press **Register Service** for a new service, or **Save Service Changes** for an existing one.

When a fee or a requirement changes, update it here first. The website and Magi then both give the new
information.

### Downloadable Forms

1. Open **Downloadable Forms** and press **Add Form**.
2. Fill in:
   - **Form Title (English) \*** and **Form Title (Bisaya Translation)**
   - **Issuing Office**
   - **Short Description**
3. Under **Form File**, press **Click to select file to upload** and choose the file: PDF, Word or an image.
   Wait until the upload finishes.
4. Tick **Published (visible on the website and to Magi)** to show it.
5. Press **Add Form**.

To replace an outdated form, edit it, upload the new file, and press **Save Changes**.

## 7. Officials, Offices and Barangays

### Municipal Officials

1. Open **Municipal Officials** and press **Add Official**.
2. Fill in:
   - **Full Name \***
   - **Position / Title \***
   - **Display Order**: the order on the Officials page. Smaller numbers come first: the Mayor is 1.
   - **Term Start Date** and **Term End Date**
   - **Official Portrait Photo**: upload a photo
3. Tick **Currently in Office (Publicly Listed on Front Page)**.
4. Press **Save Official**.

> **After an election, do not delete the outgoing officials.** Edit each one, untick **Currently in Office**, and
> press **Save Changes**. They move to the **Former Officials (Historical)** list. Magi uses that list to answer
> questions such as *"Kinsa ang mayor kaniadto?"*. Then add the new officials.

### Offices Directory

Press **Add Office**, or the **pencil** icon to edit an office. The fields are **Office / Department Name \***,
**Department Head**, **Room / Floor Location**, **Contact Phone / Local**, **Official Email** and
**Public Office Hours**. Press **Save Office** or **Update Office**.

### Barangays

Press **Add Barangay Record**, or the **pencil** icon to edit a barangay. The fields are **Barangay Name \***,
**Punong Barangay (Captain Name)**, **Contact Number**, **Population** and **Barangay Hall Address**. Press
**Save Barangay** or **Update Barangay**. After barangay elections, update each Punong Barangay here.

## 8. Transparency Seal and Bids & Awards

### Transparency Seal

1. Open **Transparency Seal** and press **Upload Transparency Document**.
2. Fill in:
   - **Document Title \***
   - **Document Category**: **Annual Budget**, **Procurement (APP / BAC)**, **Organizational Structure**,
     **SALN Compliance** or **Other Transparency Seal**
   - **Fiscal Year**
3. Under **Upload PDF Document**, upload the PDF.
4. Press **Publish to Transparency Seal**.

Documents are **archived**, not deleted, so the record stays complete:

- To take a document off the website, press its **Archive** icon.
- To see archived documents, tick **Show Archived**.
- To put an archived document back on the website, press **Restore to the public list**.

### Bids & Awards

1. Open **Bids & Awards** and press **Post Invitation to Bid**.
2. Fill in:
   - **Procurement / Project Title \***
   - **BAC Reference Number \***
   - **Procurement Status**: start with **Open for Bidding**
   - **Posting Date** and **Bid Opening Date**
3. Under **Bidding Documents / Notice of Award (PDF)**, upload the invitation or the bidding documents.
4. Press **Post Bidding Opportunity**.

When the bidding moves forward, edit the notice:

- After the bid opening, set the status to **Closed / Post-Qualification**.
- After the award, set the status to **Awarded to Bidder**, fill in **Notice of Award Date** and
  **Winning Bidder / Awarded Entity**, and upload the Notice of Award.

Then press **Update Procurement Notice**.

## 9. Messages from residents

Concerns sent through the website's **Report a Concern** page arrive in **Messages Inbox**. The Dashboard shows
how many are unread.

1. Open **Messages Inbox**. Unread messages are marked **unread**.
2. Click a message to read it in full, with the sender's name and email. Opening it marks it as read.
3. To answer, press **Reply via Email**. Your email program opens with the sender's address filled in.
4. When the concern is handled, press the message's **Archive Message** icon. It moves to the **Archived** tab, and
   **Restore to Inbox** brings it back.

To keep a message on your to-do list, use the **Mark as Unread** icon on its row.

> Messages contain residents' personal information. Under the Data Privacy Act (RA 10173), only staff who handle
> the concern should read them, and they must not be copied or shared outside the office.

## 10. How Magi knows what to answer

Magi is the chatbot at the bottom right of every page. It answers in English and Bisaya. When a resident asks a
question, Magi looks for an answer in this order:

1. **An answer staff wrote in Chatbot Responses.** It always wins.
2. **What is published on the website right now**: news, services, forms, officials, offices, barangays,
   bids and transparency documents.
3. **Magi's built-in answer** for the topic.
4. If nothing fits, Magi asks the resident to rephrase.

This means:

- **Keeping the website up to date also keeps Magi up to date.** When you post news or change a service fee,
  Magi gives the new information within 30 seconds. You do not need to change anything in Magi.
- **Drafts, archived documents and unpublished forms are hidden from Magi too.**
- **Training** (section 12) teaches Magi to *recognise* new ways of asking a question. It does not change *what*
  Magi says.
- **Chatbot Responses** (section 13) changes *what* Magi says, or adds a topic Magi did not know.

## 11. Demo: See what residents ask Magi

1. Open **Chatbot Reports**.
2. Set **Period** to **Last 30 days**, and tick **Hide greetings and small talk**.
3. Read the numbers at the top: **Questions asked**, **Answered**, **Not answered** and **Asked in Bisaya**.
4. Look at the lists below them:
   - **Most asked topics**: what residents need most. Use it to decide which pages to keep current.
   - **Most asked questions**: the **Answered as** column shows which topic Magi answered with. Look for answers
     on the wrong topic.
   - **Unanswered questions**: questions Magi could not answer. These are the ones to train.
5. To keep a copy, press **Download CSV**. The file opens in Excel.

New conversations appear when you open the page, or when you press **Refresh**.

To read whole conversations, open **Chat Logs**. **Export CSV** saves them to a file. Chat logs can contain
personal details that residents typed, so handle the exported files with the same care as the Messages Inbox.

## 12. Demo: Train Magi on a question it missed

*Example: a resident asked "asa ko mukuha ug cedula?" and Magi could not answer.*

1. Open **Chatbot Reports** and find the question in **Unanswered questions**.
2. Press **Train** on its row. A box opens: **Which answer should this question get?**
3. Under **Closest matches**, Magi suggests topics. If the right one is not there, type a word in
   **Search all topics**, for example `cedula`.
4. Pick the topic that should answer the question. Each topic shows one of two labels:
   - **Dialogflow**: one of Magi's main topics. Magi also learns similar wordings of the question.
   - **Admin topic**: a topic staff created in Chatbot Responses. Magi learns this exact question only.
5. Press **Add to training**. A message confirms it:
   - Dialogflow topics: *"Dialogflow is retraining; Magi will recognise it in about a minute."*
   - Admin topics: *"Magi will recognise it within 30 seconds."*
6. The row now shows **Trained → (topic name)**. After the time shown, open the website and ask Magi the
   question to check.

**Rules for training**

- **Train only questions about Magallanes and its services.** Questions marked **Off-topic reply** got Magi's
  "outside what I know" answer. Leave them alone unless they really are about Magallanes.
- **If no topic fits, do not force one.** Create the topic in Chatbot Responses instead (section 13).
- **Some questions are refused:** questions already trained, questions that belong to another topic, and
  questions too close to the set used to measure Magi's accuracy. The last rule keeps the accuracy score honest.
  If a question is refused, it is safe to move on.
- If the box says **"Dialogflow topics are not available yet"**, only Admin topics can be trained for now. Ask the
  LGU's IT person to give the chat server's Google service account the **Dialogflow API Admin** role (see the
  project README, "Training from the admin panel").

## 13. Demo: Add a new topic or change one of Magi's answers

Open **Chatbot Responses**. There are two buttons:

- **Add new question**: for a topic Magi cannot answer yet.
- **Change an existing answer**: to replace the reply of one of Magi's built-in topics.

### Add a new topic

*Example: the LGU opens a new scholarship program.*

1. Press **Add new question**.
2. Under **Sample questions \***, write at least 3 different ways people might ask, one per line, in English and
   Bisaya:

   ```
   How do I apply for the municipal scholarship?
   Scholarship requirements
   Unsaon pag-apply sa scholarship sa munisipyo?
   ```

3. Write the **English answer \***.
4. Write the **Bisaya answer (optional)**. If you leave it blank, Magi gives the English answer to Bisaya
   questions too.
5. Press **Save**. Magi answers within 30 seconds. Ask Magi one of your sample questions to check.

Magi matches questions to admin topics by their words. If residents ask in a different way, add that wording as
another sample question, or press **Train** on it in Chatbot Reports.

### Change an existing answer

1. Press **Change an existing answer**.
2. Search for the topic, for example `cedula`, `mayor` or `office hours`, and pick it. The box shows Magi's
   **Current answer**.
3. Write the new **English answer \*** and, if you can, the **Bisaya answer**.
4. Press **Save**. Changed topics are labelled **already changed** in the topic list.

> **A changed answer always wins, even over what is on the website.** If you write an answer that mentions
> something that can change, such as a name, a fee or office hours, you must update this answer yourself when it
> changes. Where you can, change the website section instead (sections 4 to 8), and Magi follows it
> automatically.

### Undo or delete

Press the **trash** icon on the row:

- For a **new topic**, Magi stops answering it. This cannot be undone.
- For a **changed answer**, Magi goes back to its original answer.

## 14. Good practices

- **Check your post on the public website** after saving, on a phone too.
- **Add a Bisaya version** to advisories and important announcements. Many residents ask Magi in Bisaya.
- **Keep photos small.** A photo from a phone is fine, but avoid very large files: they slow down the page on
  mobile data.
- **Upload PDFs for official documents**, so they open on any phone.
- **Write names and figures exactly** as they appear in the official document.
- **Look at Chatbot Reports once a week.** Train the unanswered questions about Magallanes, and update the
  website sections that residents ask about most.
- **Sign out** with the button at the top right when you use a shared computer.

## 15. When something goes wrong

| What you see | What to do |
|---|---|
| The website does not show my change yet | Reload the page (pull down on a phone, or press **Ctrl + F5** on a computer). Check that the item is **Published**, not a Draft. |
| Magi does not know about a new post yet | Wait 30 seconds and ask again. Check that the post is **Published**. |
| Magi's first answer takes a long time | The chat server sleeps when no one has used it for a while. The first reply can take 20 to 40 seconds; the following ones are fast. |
| I was sent back to the sign-in page | You were signed out after 30 minutes without activity. Sign in again. Anything not saved must be typed again. |
| A file does not upload | Check your internet connection and try again. If it keeps failing, upload the file somewhere the public can open it and press **Enter URL Manually** to paste its link. |
| "Dialogflow topics are not available yet" when training | Train with an Admin topic for now, and ask the IT person to fix the role (section 12). |
| I forgot my password | Use **Forgot password?** on the sign-in page (section 2). |
| The reset email does not arrive | Check the Spam folder. If the site has moved to a new domain, the IT person must add the domain in Supabase (see the [deployment guide](DEPLOYMENT.md#supabase-sign-in-on-the-new-domain)). |

For hosting, the domain and other technical matters, the LGU's IT person can follow the
[deployment guide](DEPLOYMENT.md).
