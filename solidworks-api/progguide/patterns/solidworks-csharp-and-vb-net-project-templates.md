---
type: pattern
title: SOLIDWORKS C# and VB.NET Add-in Templates
categories: [documents]
---

# SOLIDWORKS C# and VB.NET Add-in Templates

This topic describes how to use the SOLIDWORKS C# Add-in Template or the SOLIDWORKS VB.NET Add-in Template to create an add-in using Microsoft Visual Studio.

After installing the SOLIDWORKS API SDK:
- Open Microsoft Visual Studio.
- Click File > New > Project.
- In the right panel of the Create a new project dialog, select:
  - C# in the first drop-down. Then scroll the list to find and select SwCSharpAddin.

or

  - Visual Basic in the first drop-down. Then scroll the list to find and select SwVBAddin.
- Click Next.
- Modify the Project name, Location, and Solution name fields.
- Click Create.
- Open Solution Explorer in Visual Studio.
- Double-click SwAddin.* to open it.
- Notice that SwAddin uses or imports SolidWorksTools. The SOLIDWORKS API SDK installs SolidWorksTools.dll in install_dir. The template adds this DLL to the reference list of your add-in project. The DLL must be redistributed with your add-in application. Currently this DLL contains the SOLIDWORKS bitmap handler class, BitmapHandler, which is based on the SOLIDWORKS CommandManager. Use either the Microsoft Visual Studio Object Browser or Intellisense to see its members.

## See Also

- Getting Started: Overview
- SOLIDWORKS C# Add-in Template
- SOLIDWORKS VB.NET Add-In Template
