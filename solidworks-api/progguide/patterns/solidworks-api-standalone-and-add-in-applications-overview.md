---
type: pattern
title: Standalone and Add-in Applications: Overview
categories: [documents]
---

# Standalone and Add-in Applications: Overview

You can use any programming language that supports COM to create SOLIDWORKS standalone API (.exe files) and add-in (.dll files) applications. The programming languages most commonly used are:
- Visual Basic .NET (VB.NET)
- Visual C++/CLI
- Visual C# .NET
- Visual C++ 6.0

Please note that when programmatically creating a new SOLIDWORKS session, add-ins do not load even though Start Up is selected in the SOLIDWORKS Add-in dialog. You have to call ISldWorks::LoadAddIn to load your add-ins.

## See Also

- Standalone and Add-in Applications: Visual Basic .NET
- Standalone and Add-in Applications: Visual C++/CLI
- Standalone and Add-in Applications: Visual C#
- Standalone and Add-in Applications: Visual C++ 6
