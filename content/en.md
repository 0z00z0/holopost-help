@@ kom-i-gang | Getting started | Install, add an account and learn the window
Holopost brings mail, calendar, contacts, tasks, chat and files together in one application for Windows, Linux and Android.

Start by [installing the application](@kom-i-gang/installere), then [add an account](@kom-i-gang/legge-til-konto).

@@ kom-i-gang/installere | Install and start | Install on Windows, Linux and Android
Install Holopost from the installer for your device: Windows, Linux or Android.

## Windows {#windows}
1. Run the installer.
2. Start Holopost from the Start menu.

Holopost stays in the notification area when the window is closed. Choose **Exit** in the menu there to stop it.

## Linux {#linux}
Install the package and start Holopost from the application menu. Passwords are kept in the system keyring. Where there is none, install one, such as GNOME Keyring or KWallet.

## First start {#first-start}
1. [Add an account](@kom-i-gang/legge-til-konto), or [get everything from another device](@kom-i-gang/fra-annen-enhet).
2. Choose **Home** or **Work** at the question **Home or Work?** Read about [the difference](@kom-i-gang/moduler#modes).

![The mail window in Holopost](img:mail)

@@ kom-i-gang/legge-til-konto | Add an account | Mail, calendar and contacts from one address | login password imap
Holopost finds the servers from the e-mail address.

## E-mail address and password {#password}
1. Choose **Add account**.
2. Choose **Mail with calendar, contacts and tasks**.
3. Enter **Email address** and **Password**.
4. Answer the questions about name and colour.

Some providers require an app password, which is created on their website.

## Sign in with Google {#google}
For a Google account, Google handles the sign-in. Choose **Sign in with Google** and allow what Holopost asks for in the browser.

## Calendar, contacts and files from the same account {#services}
If the provider offers calendar and contacts, they are included. Choose which calendars to show. If the account has a file server, the application also gets [Files](@filer/bla).

If the server only has calendar and contacts, choose **Calendar, contacts and tasks only (no mail)**.

## When the servers are not found {#servers}
Enter server name, port and encryption from the provider under **Server settings**, and choose **Test and save**.

See also [Accounts](@innstillinger/kontoer).

@@ kom-i-gang/microsoft-365 | Microsoft 365 | Work, school and personal Microsoft accounts | outlook exchange office
:::note
Microsoft 365 is a test feature. Turn on **Microsoft 365 accounts (test)** in [Developer settings](@innstillinger/utvikler).
:::

## Work or school account {#work}
1. Choose **Add account** and enter the address.
2. Choose **Sign in with Microsoft** and complete the sign-in in the browser.

Mail, calendar and contacts are fetched. Tasks stay on the device.

## Personal account {#personal}
Personal accounts sign in the same way.

## When an administrator must approve {#approval}
Some organisations require approval. Holopost shows a ready text to send to the IT department. Sign in again once the application is approved.

@@ kom-i-gang/fra-annen-enhet | Get everything from another device | Copy accounts and settings to a new device | new pc move qr
Accounts, passwords and shared settings can be copied from a device already in use. Mail is not copied; it stays with the provider.

## Show or scan the code {#code}
1. Choose **Connect to another device** on the new device.
2. Open **Devices and sync** in the settings on the old one, and choose **Add device**.
3. Scan the code, or paste it.

## Compare the pattern {#compare}
Both screens show a pattern. Approve only if they match.

![Pairing two devices with a code and a pattern](img:pairing)

## What is copied {#copied}
Mail accounts with passwords, and settings shared between devices. Size, windows and other per-device choices stay as they are.

See also [devices](@hologram/enheter) and [settings sync](@innstillinger/synkronisering).

@@ kom-i-gang/vinduet | The window and shortcut bar | Finding your way around
## The shortcut bar {#shortcuts}
The shortcuts switch between Mail, Calendar, Contacts, Tasks, Chat, Files and Settings. `Ctrl`+`1` to `9` selects a section. Choose its position under [Window layout](@innstillinger/vindu).

![The window with the shortcuts (1), the list (2) and the reading pane (3)](img:mail-open)

1. The shortcuts
2. The list
3. The reading pane

## The list and the reading pane {#panes}
The list shows the contents of the section. The selected item is shown beside or below it.

## Messages and errors at the bottom {#messages}
Errors and notices appear at the bottom. Click a message to fix the problem or try again. The undo button takes back the last action; see also `Ctrl`+`Z`.

## Text size {#text-size}
`Ctrl`+`+` and `Ctrl`+`-` change the message text. `Ctrl`+`Shift`+`+` and `-` change the whole window.

@@ kom-i-gang/moduler | Home, Work and modules | Show only what you need | mode simple advanced
## The difference between Home and Work {#modes}
**Home** shows fewer controls and calmer lists. **Work** shows all controls and denser lists. Switch in the menu or in the settings.

## Turn parts of the application on and off {#modules}
Under **Modules** in the settings you can disable contacts, tasks or chat, for instance. Nothing is deleted. The choices are remembered for Home and for Work.

## Extra tools {#extra}
**Extra tools** holds functions such as Bcc, formatting, folder options and diagnostics. Turn on the groups you need.

@@ tips | Tips | Short tips on features that are easy to miss
The same tips appear in the empty panes of the application.

@@ tips/e-post | Tips: Mail | Events, tickets and chat view
## The mail knows when it happens {#mailEvent}
:::note
Requires [AI help](@ki/sla-pa) to be turned on.
:::

When Holopost finds a coming event in a recent message addressed to the account, a line appears at the top of the message. Select **Add to calendar**. A date in the text is not always enough. Mailing-list messages need a known booking. See [Events in mail](@e-post/avtaler-fra-epost#event).

## The ticket finds its event {#ticket}
:::note
Requires [AI help](@ki/sla-pa) to be turned on.
:::

Open the mail with the ticket. If the event is already in the calendar, select **Add the ticket to it**. Otherwise the button has another name, for example **Add to calendar**.

## Several messages, one event {#manyMails}
:::note
Requires [AI help](@ki/sla-pa) to be turned on.
:::

Select the messages and choose **Make calendar event** in the menu.

## Mail as a chat {#asChat}
Conversations open **As chat** by default. On a computer, turn the view off and on with **As chat** in the **View** menu. On a phone, switch between **As e-mail** and **As chat** in the menu. See [Read a message](@e-post/lese#view).

@@ tips/kalender | Tips: Calendar | New events, tasks in the day and invitations
## Draw the time, type, done {#drawTime}
Open the day or week view.

- Computer: Drag across the time, type a title and press `Enter`.
- Phone: Hold on a time, drag, and type a title.

## Tasks get room in the day {#taskTime}
Right-click or hold a task and choose **Place in calendar**.

## Follow without attending {#follow}
Select **Follow** on an invitation. The meeting stays in the calendar as free time. Microsoft accounts do not have this choice. See [Invitations](@kalender/invitasjoner#answer).

## Tickets where they are needed {#linked}
:::note
Requires [AI help](@ki/sla-pa) to be turned on.
:::

Open an event made from mail. **Mail and tickets** holds the messages behind it.

@@ tips/oppgaver | Tips: Tasks | The quick entry line and today's list
## Write the task as a sentence {#sentence}
Type “Call the plumber tomorrow 14:00 #house” in the field above the task list. Date, time and tag are filled in. A new tag is created only after a question. The title field of a new task does not read the text. See [Write a task quickly](@oppgaver/lister#quick).

## A list for today alone {#today}
Right-click or hold a task and choose **Add to today**. The task then appears under **Today**.

## End the day tidily {#endDay}
Open **Today** and choose **Review the day** in the menu. See [Your day and time tracking](@oppgaver/dagen#review).

@@ tips/chat | Tips: Chat | SMS, sending later and reminders
## Text messages from the computer {#sms}
Messages from your own Android phone appear on the computer, and replies are sent from the phone. The phone must be [connected](@chat/sms#setup).

## Write now, send later {#later}
Press **Attach and more** beside the message field and choose **Send later**. See [Send later](@chat/senere).

## A reminder of a message {#remind}
Right-click or hold the message and choose **Remind me**. The reminder becomes a task.

@@ tips/kontakter | Tips: Contacts | New contacts, history and contact cards
## The signature fills in the contact {#signature}
Choose **New contact from sender**. Phone and company come from the signature. The place of the choice depends on the view:

- As chat: Right-click or hold the message.
- As e-mail, computer: Open **More actions**.
- As e-mail, phone: The choice is not available. Switch to **As chat**.

## Everything with one person {#history}
Open a contact. **History** gathers what has been shared.

## Hand over a contact card {#card}
Open a contact and press **Send contact card with Hologram**. Requires a [connected device or friend](@hologram/enheter).

@@ tips/hjelperen | Tips: The AI helper | Ask, take notes and undo
:::note
Requires [AI help](@ki/sla-pa) to be turned on.
:::

## The head at the top is the helper {#helper}
Press the head at the top, then ask a question or give it a job. See [The AI helper](@ki/hjelperen).

## Notes on a long message {#notes}
Open the message and ask the helper: “Make notes on this message”.

## Undo a whole job {#undoJob}
After the helper has done a job with several steps, **Undo all** takes back the steps that can be undone.

@@ tips/enheter | Tips: More devices | Clipboard, continuing and one-time codes
## Copy here, paste there {#clipboard}
Copy text on the computer and press `Ctrl`+`Alt`+`H`. The text lands on the clipboard of the last used device. The shortcut can be changed or removed, and the tip in the application shows the current keys. Without a shortcut, it shows no key. On Linux under Wayland, the shortcut may not work. See [Send between devices](@hologram/sende).

## Continue on another device {#continue}
Choose the device under **Devices** in Settings and press **Continue there with what is open here**.

## The code comes to the computer {#codes}
Turn on **One-time codes to the PC** for this device in Settings on the phone.

@@ e-post | Mail | Read, write, sort and find
Read and write mail from all your accounts.

@@ e-post/listen | The mail list | Read, select and tidy the list | inbox
**All inboxes** shows mail from every account. `Alt`+`1` to `9` opens the inbox of one account.

## One by one or grouped {#grouping}
**Grouped** shows a message and its replies on one row. **One by one** shows each message separately. Choose under [Mail settings](@innstillinger/e-post).

![The mail list](img:mail)

## Select several {#select}
Choose **Select** in a row's menu, or press `Ctrl`+`A` to select all.

## Move, archive and delete {#move}
- Archive: `Backspace`
- Delete: `Delete`
- Delete permanently: `Shift`+`Delete`
- Move to: `Ctrl`+`Shift`+`V`

On the phone, swipe the row. Choose the actions under **Swipe actions in mail**.

## Undo {#undo}
Choose **Undo**, or press `Ctrl`+`Z`.

@@ e-post/lese | Read a message | View, pictures, printing and unsubscribing
## As e-mail or as chat {#view}
A conversation can be read **As e-mail** or **As chat**. Switch in the **View** menu.

![An open message](img:mail-open)

## Pictures from the sender {#pictures}
Pictures from the web can reveal that the message has been opened. Choose **Load images** for one message, or always load them from that sender. See [Privacy and sharing](@innstillinger/personvern).

## Print {#print}
`Ctrl`+`P` prints the message.

## Unsubscribe {#unsubscribe}
Choose **Unsubscribe** at the top of a newsletter.

## Open in its own window {#window}
Choose **Open in new window** in the menu.

@@ e-post/vedlegg | Attachments and preview | Open, view and save files | file pdf picture holoview
## Open in HoloView {#preview}
Select an attachment to view it in HoloView without starting another program. Pictures, PDF, spreadsheets and office documents are shown, some with a simplified layout.

## Save to the computer or cloud files {#save}
Choose **Save as…** or **Save all…**. With a file server you can choose **Save to cloud files**. `Ctrl`+`S` saves the attachment shown.

## Blocked file types {#blocked}
File types that can run programs are never opened or saved from mail. The list is under [Privacy and sharing](@innstillinger/personvern).

@@ e-post/skrive | Write and reply | New mail, reply and forward | send compose
`Ctrl`+`N` starts a new message. `Ctrl`+`R` replies, `Ctrl`+`Shift`+`R` replies to all, and `Ctrl`+`Shift`+`F` forwards.

![The compose view](img:compose)

## Recipients {#recipients}
Enter a name or address in **To**. Show **Cc** with `Alt`+`C`, **Bcc** with `Alt`+`B`.

## Formatting, tables and code {#format}
Turn on **Formatted text** for headings, lists, tables and code.

## Attach files or a cloud link {#attach}
Choose **Attach files**, or **Link to a cloud file**. Anyone with the link can open the file.

## Undo send {#undo-send}
Send with `Ctrl`+`Enter`. While the countdown runs you can cancel.

## Drafts and outbox {#drafts}
`Ctrl`+`S` saves the draft. Messages not yet sent are in **Outbox**.

@@ e-post/signaturer | Signatures | Create and choose a signature
## Create a signature {#create}
1. Press `Ctrl`+`Shift`+`G` in the compose view.
2. Create a signature with a name, text and an optional picture.

An existing signature can be pasted as HTML.

## Choose a signature for an account {#account}
Choose which signature is used for **New mail** and for **Replies and forwards**.

@@ e-post/mapper | Folders | Create, pin and empty folders
`Alt`+`F` shows or hides the folders.

## Create, move and rename {#manage}
Right-click a folder and choose **New subfolder**, **Move to** or **Rename**. The keys are `Ctrl`+`Shift`+`N`, `Ctrl`+`Shift`+`M` and `F2`.

## Pin folders {#pin}
Choose **Pin** to keep a folder at the top.

## Empty a folder {#empty}
Choose **Empty folder**. The messages are deleted permanently.

@@ e-post/regler | Rules, Priority and junk | Sort mail automatically | spam filter
## Priority and Regular {#priority}
The inbox can be split into **Priority** and **Regular**. Move a message with **Move to Priority** or **Move to Regular**; the choice is remembered for the sender.

## Create a rule {#rules}
1. Open **Rules** in the settings and choose **New mail rule**.
2. Choose what must match: sender, recipient or subject.
3. Choose what happens, then choose **Save rule**.

Rules apply from the top. The first one that matches is used.

## Block a sender {#block}
Mail from a blocked sender goes to junk.

## Junk {#junk}
`Ctrl`+`J` marks a message as **Junk**. Choose **Not junk** to reverse it. See also [Sorting with AI](@ki/sortering).

@@ e-post/paminnelser | Flags, reminders and snooze | Remember messages | snooze later
## Flag {#flag}
`Insert` sets or removes a flag. Choose **Mark complete** when done.

## Get a reminder {#reminder}
Choose **Remind me** and a time, such as **Tomorrow** or **Next week**.

## Snooze {#snooze}
Choose **Snooze**. The message leaves the list and returns at the chosen time.

@@ e-post/sok | Search | Find messages again
`Ctrl`+`F` puts the cursor in the search field. Search finds words in subject, sender and text.

## Narrow the search {#narrow}
| Type | Finds |
|---|---|
| `from:kari` | sender |
| `to:ola` | recipient |
| `subject:invoice` | words in the subject |
| `is:unread` | unread mail |
| `is:flagged` | flagged mail |
| `has:attachment` | mail with attachments |
| `after:2026-01-31` | after a date |
| `before:2026-01-31` | before a date |
| `type:pdf` | attachment type |

## Save a search {#save}
Choose **Save search**.

## When something is not found {#missing}
Large messages not downloaded can be searched once they have been opened. The search index can be rebuilt under [Mail settings](@innstillinger/e-post).

@@ e-post/avtaler-fra-epost | Events, travel and invoices in mail | From message to calendar and payment | flight ticket bill
:::note
Requires [AI help](@ki/sla-pa) to be turned on.
:::

## Add an event to the calendar {#event}
When Holopost finds an event, it is shown on a line at the top of the message. You can also choose **Add to calendar**. Nothing is added until the event is saved.

## Travel and tickets {#travel}
Tickets can be shown from the event with **Show ticket**. **The whole journey** collects the events of one trip.

## Invoices and account numbers {#bills}
Amount, due date and account number are shown from the invoice. Holopost warns if the account number has changed. Check it with the sender before you pay.

@@ kalender | Calendar | Events, invitations and views
The calendar shows events from all your accounts.

@@ kalender/visninger | Day, week, month, year and agenda | Switch views and find a day
## Switch views {#views}
Choose **Day**, **Week**, **Month**, **Year** or **Agenda**. `Tab` goes to the next view, `Ctrl`+`Shift`+`1` to `5` selects one directly.

![The week view](img:calendar)

![The month view](img:calendar-month)

## Find a day {#find}
`Ctrl`+`T` goes to today. Browse with **Previous** and **Next**.

## Search the calendar {#search}
Search for text and choose **Show in calendar** on a result.

@@ kalender/avtale | Events | Create, change and repeat events | meeting appointment map
## Create an event {#create}
Press `Ctrl`+`N`, or drag across a time in the day or week view, type a title and press `Enter`.

![The new event form](img:calendar-event)

## Change and move {#edit}
`Ctrl`+`E` edits. Drag an event to move it. `Delete` removes it.

## Repeating events {#repeat}
Choose under **Repeat**. When changing one, choose **This event only**, **This and following events** or **All events**.

## Time zones {#zones}
Start and end can each have their own time zone, for example for a flight.

## Directions and map {#map}
Enter a **Location** and choose **Show on the map**. Save regular places under [Places](@innstillinger/steder). For flights, Holopost can fetch flight times from the airports.

@@ kalender/invitasjoner | Invitations | Answer and invite
## Answer an invitation {#answer}
Choose **Accept**, **Tentative** or **Decline**. With **Follow**, the meeting stays in the calendar as free time without you attending.

## Propose a new time {#propose}
Choose **Propose a new time** and **Send the proposal**.

## Invite others {#invite}
Find **Attendees** in the event and save. The invitation is sent to them.

## See when others are free {#availability}
**Availability** shows whether attendees are free, where the server provides it.

@@ kalender/kalendere | Calendars and calendar files | Show, colour and import | ics
## Show and hide {#show}
Turn calendars on and off under **Calendars**.

## Colours {#colours}
Each calendar can have its own colour.

## New calendars {#new}
When new calendars appear on an account, choose which ones to sync.

## Open a calendar file {#file}
Press `Ctrl`+`O`, or open the file from a message. Choose a calendar and **Add events**.

@@ kontakter | Contacts | People, contact cards and lists
Contacts from all address books in one place.

@@ kontakter/finne | Find and organise contacts | Search, favourites and birthdays
## Search {#search}
`Ctrl`+`F` searches the contacts.

![The contact list and a contact card](img:contacts)

## Favourites and address books {#books}
`Alt`+`F` makes a contact a favourite. Choose an address book or **All contacts** in the list.

## Select several {#select}
Select several to move, copy, delete or add them to a list.

## Birthdays {#birthdays}
Birthdays are shown in the calendar.

@@ kontakter/kontaktkort | The contact card | Everything about a person in one place
## What the card shows {#contents}
Picture, name, job title, phone, e-mail, address, birthday, note and which lists the person is on.

![A contact card](img:contacts)

## Get in touch {#reach}
- `Ctrl`+`E`: **Write email**
- `Ctrl`+`C`: **Call**
- **Send message**

## Edit the card {#edit}
Change phone and e-mail directly on the card. `Shift`+`E` opens all fields.

## History {#history}
**History** shows the latest items with the person. **Show older** goes further back.

@@ kontakter/endre | Create and edit a contact | Name, picture and duplicates
## Name, phone and e-mail {#fields}
Press `Ctrl`+`N` for **New contact**. Fill in the fields and choose **Save**.

## Picture {#picture}
Choose **Add photo** on the card.

## When the contact already exists {#duplicate}
If the same e-mail address, phone number or name exists, Holopost asks whether to **Update** or **Save as new**.

@@ kontakter/lister | Contact lists | Send to several people at once | group distribution list
## Create a list {#create}
Press `Ctrl`+`Shift`+`N` for **New list** and find the members.

## Paste addresses {#paste}
Choose **Paste addresses from a recipient field**.

## Send to everyone {#send}
Choose **Email all members**.

@@ kontakter/kontaktfiler | Contact files | Open vCard files | vcard vcf
## Open a contact file {#open}
Open a .vcf file and choose **Add to contacts**.

## Choose an address book {#book}
Choose the address book under **Add to**.

@@ kontakter/sende | Send a contact | Share a contact card | business card
## Share contact {#share}
Choose **Share contact** on the card. The contact is sent as a contact file, picture included, to the program or person you choose.

## Send with Hologram {#hologram}
If you have connected [devices or friends](@hologram/sende), you can choose **Send contact card with Hologram**.

@@ oppgaver | Tasks | Lists, boards and today's work
Tasks are kept in lists and synced with the account.

@@ oppgaver/lister | Lists and tasks | Write tasks and set due dates | todo
![The task list](img:tasks)

## Add a task quickly {#quick}
Type in the field at the top and press `Enter`. Short codes fill in the rest:

| Code | Means |
|---|---|
| `#home` | tag |
| `+list` | list |
| `!1` `!2` `!3` | priority |
| `15m`, `1h` | estimate |
| `tomorrow`, `24.12` | date |
| `14:30` | time |
| `^15m` | reminder before |

## Due date, priority and reminder {#due}
Open the task to set **Due date**, **Priority**, **Reminder** and **Repeat**.

## Files and people {#files}
Add files of up to 2 MB, and assign the task to a person.

## Tasks in the calendar {#calendar}
Choose **Place in calendar** in the task's menu.

@@ oppgaver/tavle | Board and matrix | See tasks in columns or squares | kanban
:::note
Requires the **Task planning** module. See [modules](@kom-i-gang/moduler#modules).
:::

## Board with columns {#board}
Choose **Board** under **View**. Create columns and drag tasks between them.

![Tasks as a board](img:tasks-board)

## Urgent and important {#matrix}
**Matrix** arranges tasks by **Urgent** and **Important**, from due date and priority.

@@ oppgaver/deck | Deck boards | Boards from Nextcloud Deck | nextcloud
:::note
Requires an account with Deck and the **Task planning** module.
:::

## Open a board {#open}
Choose a board under **Deck boards**.

## Cards, labels and people {#cards}
Create a **New card**, and set labels and assignees. Changes are saved in Deck.

@@ oppgaver/dagen | Your day and time tracking | Plan the day and track time | pomodoro timer
## Pick tasks for the day {#pick}
Choose **Add to today** in a task's menu.

## Track time {#timer}
Choose **Start the timer**, or **Pomodoro** for work periods with breaks.

## Review the day {#review}
Choose **Review the day** and decide what happens to unfinished tasks.

## Work history {#history}
The history shows completed tasks and time spent.

@@ oppgaver/fokus | Focus session | Work without interruptions | focusdesk
:::note
Requires the FocusDesk application on the same computer.
:::

## Start from a task or event {#start}
Choose **Start focus session**, the number of minutes and the type: **Program focus** or **Screen break**.

## End the session {#stop}
Choose **Stop focus session**. Some sessions must be confirmed after a wait.

@@ chat | Chat | Conversations, SMS and sharing
Chat brings together conversations from Nextcloud Talk and SMS from your own Android phone.

@@ chat/samtaler | Conversations | Start and tidy conversations
:::note
Requires an account on a server with Talk.
:::

## Start a conversation {#start}
Press `Ctrl`+`N` for **New conversation**, find a person and choose **Start**.

![The conversation list](img:chat)

## Groups {#groups}
Add more people and name the group.

## Archive, leave and delete {#archive}
`Backspace` archives. **Leave conversation** and **Delete conversation** are in the menu.

## Open in its own window {#window}
Choose **Open in new window**.

@@ chat/meldinger | Messages | Reply, react and send files | emoji voice
## Reply, react and mention {#reply}
`Ctrl`+`R` replies to a message. Choose **React** for an emoji, and type @ to mention someone.

## Edit and delete {#edit}
Choose **Edit** or **Delete** in the menu of your own messages.

## Pictures, files and voice messages {#files}
Choose **Attach and more** by the message field.

## Polls {#polls}
Choose **New poll** and write the question and choices.

## Forward {#forward}
Choose **Forward to** in the menu.

@@ chat/senere | Send later and reminders | Schedule messages | scheduled
## Choose a time {#schedule}
Choose **Send later** and a time. The device must be on and online then.

## Change or stop {#change}
Choose **Change time**, **Send now** or **Cancel sending**.

## Reminder about a message {#reminder}
Choose **Remind me**. The reminder becomes a task.

@@ chat/sms | SMS | Text messages from the computer | text message rcs
## What must be connected {#setup}
An Android phone with Holopost, [approved as your own device](@hologram/enheter). For RCS, groups and pictures, connect Google Messages on the phone, under the accounts in the settings.

![SMS goes through the phone](img:sms)

## Choose the sender {#sender}
**Send from** chooses between Talk and SMS.

## Limitations {#limits}
SMS without Google Messages is text only. The phone needs a mobile network.

@@ filer | Files | Browse and share files on the file server
:::note
The section appears when an account has a file server.
:::

@@ filer/bla | Browse, upload and share | The files on the server | nextcloud opencloud cloud files
## Browse folders {#browse}
Open **Files** and choose a folder. **Search all files** finds files in any folder.

## Preview {#preview}
Select a file to view it. If you change an opened file, Holopost asks whether to upload it.

## Upload and organise {#upload}
**Upload**, **New folder**, **Rename**, **Move** and **Delete** are in the view.

## Share {#share}
Choose **Share**. Share with a person, or choose **Make a link** and how long it lasts.

@@ hologram | Devices and Hologram | Connect your own devices and friends
Hologram sends text, files, links and the clipboard between your own devices, through a server account with chat.

![Hologram connects the devices](img:hologram)

@@ hologram/enheter | Connect a device | Add and approve devices | phone pairing qr
## Add a device {#add}
Open **Devices and sync** in the settings and choose **Add device**. See [Get everything from another device](@kom-i-gang/fra-annen-enhet).

## Approve {#approve}
A new device must be approved before it receives SMS and calls. Compare the pattern and choose **Approve**, or **Not mine**.

## Remove a lost device {#remove}
Select the device and choose **Remove**. If it has synced settings, also choose **Lock out** under **Lost a device?**.

@@ hologram/sende | Send between devices | Clipboard, files and ringing | copy
## Clipboard, links and files {#send}
Choose **Send** and a device or friend. `Ctrl`+`Alt`+`H` sends the clipboard to the device used last.

## Continue on another device {#continue}
Choose **Continue there with what is open here**.

## Ring a missing phone {#ring}
Choose **Ring the phone**.

@@ hologram/telefonen-pa-pc | Calls and SMS from the phone | Notifications and SMS on the computer
## Turn on {#enable}
1. On the phone: turn on **Calls** and **SMS** under **This phone shares with my other devices**.
2. On the computer: turn on **Show calls and SMS of the phone on this device**.

## When approval is missing {#approval}
SMS and calls only pass between approved devices. Approve on both, see [Connect a device](@hologram/enheter#approve).

@@ hologram/venner | Friends and location | Invite and share your location | map where are you
## Invite a friend {#invite}
Choose **Invite a friend** and enter a user name or e-mail address. The friend can accept or decline.

## Share your location {#position}
Turn on **Share position with friends**, and choose for each friend whether **Location** is allowed.

## Who has asked {#requests}
**Position requests** shows who has asked.

## Children {#children}
With **This is my child**, a parent can always see where the child's phone is. The phone always shows that the location is shared, and only the parent can end it.

@@ ki | AI help | Sorting, drafts and the helper
AI help is off until you add an AI service.

@@ ki/sla-pa | Turn on AI | Service, key and accounts | ai chatgpt claude
## Choose a service {#service}
Open **AI help** in the settings. Choose an online service or your own server.

## Key and model {#key}
Paste the **Key to the service**. Choose fast, balanced or thorough answers. The service may charge for use.

## Choose accounts {#accounts}
For each account choose **Read and act**, **Only read** or **Off**.

@@ ki/hjelperen | The AI helper | Ask and get things done | assistant
## Ask {#ask}
Choose **Ask the helper**, and ask a question or describe a job. It looks things up in mail, calendar and contacts.

## Proposals and drafts {#drafts}
Every change is a proposal waiting for a press. The helper never sends mail.

## The worklist {#worklist}
A request for several things becomes a job in the **Worklist**, with a button for each step.

## Notes on a message {#notes}
**Notes on the message** summarises what it asks for.

## Undo what the helper did {#undo}
Choose **Undo all**.

@@ ki/sortering | Sorting with AI | Priority, categories and junk
:::note
Requires an [AI service](@ki/sla-pa).
:::

## Priority and Regular {#priority}
Turn it on under **Sorting with AI**. New mail is sorted separately for each account.

## Your own categories {#categories}
Choose **New category**, describe what belongs there and choose a folder.

## When the judgement is wrong {#wrong}
Move the message. The choice is remembered for the sender and overrides AI.

@@ ki/hva-ki-leser | What AI reads | What is sent and when | privacy
## What is sent, and when {#sent}
**What AI reads** in the settings shows each function with what it sends, the limits and what is kept. Passwords, attachments (except PDFs read for events and invoices) and chat messages are never sent.

## Metered network {#metered}
On a metered network little is sent automatically.

## Turn off for an account {#off}
Set the account to **Off** under **Accounts** in AI help.

@@ innstillinger | Settings | Accounts, appearance, notifications and privacy
`Ctrl`+`,` opens the settings. **Search settings** finds a setting.

![The settings](img:settings)

@@ innstillinger/kontoer | Accounts | Name, servers and folders
## Name, picture and colour {#identity}
Select the account and change sender name, picture and **Name and colour**.

## Servers and password {#servers}
**Server settings** and **Change password** are on the account page. If the sign-in stops working, choose **Sign in again**.

## Folders {#folders}
Choose which folders are Sent, Drafts and Junk, and their order.

## Remove an account {#remove}
**Remove account** deletes the account's contents on the device. Nothing is deleted on the server.

@@ innstillinger/utseende | Appearance | Theme, density and text | dark light autocorrect
## Theme and colours {#theme}
Choose **Light**, **Dark** or **Follows the device**, a style and an accent colour.

## Density {#density}
**Compact** gives more rows, **Spacious** more room.

## Text replacement {#replace}
**Text replacement** swaps text as you type, for example into symbols. Backspace right afterwards restores what you typed.

@@ innstillinger/sprak | Language, date and time | Choose language and formats
## Language {#language}
Choose a **Language**, or **System language**.

## Date format {#format}
Choose a 12 or 24 hour clock and the first day of the week.

@@ innstillinger/vindu | Window layout | Shortcuts and panels
## Position of the shortcuts {#shortcuts}
Choose **Bottom**, **On the left** or **In the drawer**. **Hide automatically** tucks them away until needed.

## Panels {#panels}
Choose whether an open message is shown **Beside**, **Below** or **On its own**.

@@ innstillinger/varsler | Notifications | What you are told about | quiet sound
## What you are notified about {#what}
Choose notifications for all mail or only priority mail, and reminders before events.

## Quiet periods {#quiet}
**Quiet hours** gives silent notifications at night, outside working hours or at times you set.

## Buttons on notifications {#buttons}
Choose which buttons a notification has. A phone shows three.

@@ innstillinger/e-post | Mail | Conversations, swipes and search
## Conversation view {#conversations}
Choose **Grouped** or **One by one**, and whether replies are shown as chat.

## Undo send {#undo}
Choose how long a message can be recalled.

## Swipe actions {#swipe}
Choose actions for swiping right and left. A single action runs on a full swipe.

## Rebuild the search {#rebuild}
Choose **Build search again** if search misses what it should find.

@@ innstillinger/kalender | Calendar | Hours, week numbers and new events
## Hours shown {#hours}
Choose **First hour** and **Last hour** for the day and week views.

## Week numbers {#weeks}
Turn on **Week numbers**.

## Where new events go {#new}
Choose a calendar under **Where new events go**.

@@ innstillinger/kontakter-oppgaver-chat | Contacts, tasks and chat | Settings for the three sections
## Contacts {#contacts}
Sorting by first or last name, company beside the name, and contacts from the phone.

## Tasks, focus and breaks {#tasks}
**Focus time**, **Short break**, **Long break**, a reminder to stretch and swipe actions.

## Chat and standard replies {#chat}
**Standard replies** appear under **Send message** on a call notification. Also choose which key sends.

@@ innstillinger/steder | Places | Home, work and maps | address
## Save home and work {#save}
Choose **Add place**, the type and the address. Places are shared between devices.

## Search the map {#search}
**Search the map** finds places. Map data is fetched from OpenStreetMap while the map is shown.

@@ innstillinger/personvern | Privacy and sharing | Pictures, file types and location | security
## Pictures in mail {#pictures}
Under **Show pictures from others**, choose whether pictures are shown, or **Ask first**.

## Blocked file types {#blocked}
**Blocked file types** lists files never opened from mail.

## Location {#position}
Your location is shared only when you have turned it on. See [Friends and location](@hologram/venner).

@@ innstillinger/programmer | Programs with a key | Give other programs access | agent mcp
## Give a program access {#give}
Choose **Give a program access**, a name and **Can read** or **Can change**. The key is shown only once. No key can send mail or change settings.

## Withdraw access {#revoke}
Choose **Withdraw the key**.

@@ innstillinger/synkronisering | Settings sync | The same settings on every device
## Turn on {#enable}
Choose **Keep devices alike**, and an account or folder to carry the settings.

## The passphrase {#passphrase}
The settings are encrypted with a passphrase of at least 8 characters. A new device must enter it.

## What is included {#included}
Accounts, rules and settings. Passwords are included if you choose. Mail is not.

## Delete what has been synced {#delete}
Choose **Delete the synced settings**. Each device keeps its own.

@@ innstillinger/utvikler | Developer settings | Log, network and experiments | diagnostics
The page appears in the list after repeated clicks on the version number under **About and updates**.

## Log and network {#log}
Detailed logging and information on network and sync.

## Connections {#connections}
The status of the services the application is connected to.

## Experiments {#experiments}
Features being tried out. They may change or disappear.

@@ oppslag | Reference | Shortcuts, errors and terms
Look up keys, error messages and terms.

@@ oppslag/hurtigtaster | All keyboard shortcuts | The keys of the whole application | shortcut hotkey
<!--shortcuts-->

## Change a shortcut {#change}
Open **Keyboard shortcuts** in the settings, select a line and press the new keys. **Restore all** brings back the defaults.

@@ oppslag/holopulse | HoloPulse by the clock | An overview from the notification area | tray icon
## Open {#open}
Click the Holopost icon in the notification area.

## What it shows {#contents}
Today's events and tasks, including overdue ones, with buttons to create new items. **Nothing for today** means the list is empty.

@@ oppslag/feil | When something does not work | Common errors and feedback | troubleshooting problem
## Sign-in refused {#sign-in}
Check the password. Some providers require an app password. Choose **Sign in again** under [Accounts](@innstillinger/kontoer).

## Mail that was not sent {#not-sent}
Look in **Outbox** and choose **Send again**. If it says **May have been sent; check Sent.**, check there first.

## Damaged database {#database}
Holopost repairs the database and fetches mail again. A message says what, if anything, is missing.

## Send feedback {#feedback}
Press `Ctrl`+`Shift`+`Y`, or hold two fingers still on the screen. Cover anything private before sending.

@@ oppslag/oppdateringer | Updates and version | Keep the application current | about
## Update {#update}
Choose **Check for updates** under **About and updates**, then **Install and restart**.

## What is new {#notes}
**Release notes** shows the changes.

## Licences {#licences}
**Third-party notices** lists components from others. Holopost is proprietary software.

@@ oppslag/ordliste | Glossary | Terms used in the application
| Term | Means |
|---|---|
| **Hologram** | sending and sharing between your own devices and friends |
| **HoloPulse** | the overview in the notification area |
| **HoloView** | the file preview |
| **Module** | a part of the application that can be turned off |
| **Cloud files** | files on a file server |
| **Snooze** | remove a message until later |
