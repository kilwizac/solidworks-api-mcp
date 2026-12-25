---
type: pattern
title: Standalone and Add-in Applications: Visual C#
categories: [documents]
---

# Standalone and Add-in Applications: Visual C#

Visual C# .NET Standalone and Add-in Applications

## Standalone Applications (.exe files)

To create an instance of SOLIDWORKS, your executable project should contain lines of code similar to the following:

```
static void Main(string[] args)
{
    SldWorks.SldWorks swApp;
    swApp = new SldWorks.SldWorks();
    swApp.ExitApp();
    swApp = null;
}
```

Additionally, you must have added references to the SOLIDWORKS type libraries.

## Add-in Applications (.dll files)

You can create a Visual C# .NET DLL add-in using the SOLIDWORKS C# Add-in Template included in the SOLIDWORKS API SDK. See SOLIDWORKS C# Add-in Template for details.

## See Also

- Type Libraries
- Getting Started: Overview
- SOLIDWORKS C# Add-in Template
