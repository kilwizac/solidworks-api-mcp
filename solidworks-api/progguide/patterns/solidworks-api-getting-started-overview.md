---
type: pattern
title: Getting Started: Overview
categories: [documents]
---

# Getting Started: Overview

Prior to developing SOLIDWORKS API applications, you should be familiar with using the SOLIDWORKS Design software interactively and programming in the languages that you intend to use. If you are not, then you should:
- Attend SOLIDWORKS Design training courses offered at SOLIDWORKS Authorized Training and Support Centers.
- Take courses in the programming languages that you intend to use.

The SOLIDWORKS API SDK contains templates that help you develop SOLIDWORKS add-ins.

## To install the SOLIDWORKS API SDK:
1. Ensure that Microsoft Visual Studio is installed.
2. For SOLIDWORKS Design installations, copy \apisdk\SolidWorks API SDK.msi from the installation media to a local directory. For SOLIDWORKS Design connected to the 3DEXPERIENCE platform installations, copy \win_b64\resources\MSI\SOLIDWORKS API SDK.msi from the installation media to a local directory.
3. Double-click apisdk.exe or SolidWorks API SDK.msi to run the API SDK InstallShield Wizard. (If you have multiple Visual Studio versions, you may need to manually copy the template zip files to the template folders of each VS version. Locate and copy the zip files to c:\Users\user\Documents\Visual Studio 20xx\Templates\ProjectTemplates\Visual Basic and Visual C#.)
4. Restart Visual Studio. SwVBAddin, SwCSharpAddin, and SOLIDWORKS COM Non-Attributed Add-in Wizard templates should be available in the Create a new project dialog. See the Using the SOLIDWORKS C# and VB.NET Add-in Templates to Create Add-ins and the Using the SOLIDWORKS COM Non-Attributed Add-in Wizard to Create a C++/CLI Add-in topics.

## See Also

- Standalone and Add-in Applications: Overview
- SOLIDWORKS C# and VB.NET Add-in Templates
- SOLIDWORKS C++/CLI COM Add-in Wizards
