---
title: "Set the Default Text Editor in MobaXterm"
description: "Replace MobaXterm's built-in editor (MobaTextEditor) with your favourite one, such as Sublime Text or VS Code."
categories: [productivity, how-to]
---

Straight to the point: here is how to change MobaXterm's default editor to whichever editor you prefer.

## Steps

1. Open **Settings → Configuration**.
2. In the dialog that opens, click the highlighted option to choose an external editor:

   ![MobaXterm configuration dialog with the default editor option highlighted]({{ site.baseurl }}/assets/images/mobaxterm.png)

3. A file picker opens. Browse to the installation directory of your editor and select its executable.

I prefer Sublime Text, so I picked `sublime_text.exe` from its installation folder. From now on, double-clicking a remote file in the SFTP side panel opens it in Sublime, and saving pushes the change back to the server.

Let me know if you run into any issues. Cheers!
