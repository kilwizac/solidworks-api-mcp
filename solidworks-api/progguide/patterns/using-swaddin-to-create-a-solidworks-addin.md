---
type: pattern
title: Add-ins, Templates, and Wizards: SwAddin
categories: [documents]
---

# Add-ins, Templates, and Wizards: SwAddin

Using SwAddin to Create a SOLIDWORKS Add-In

You can create a SOLIDWORKS add-in using the ISwAddin object instead of using a SOLIDWORKS add-in wizard.

When you use the ISwAddin object to create a SOLIDWORKS add-in, the add-in must include some specific functionality and code. It is also important to understand what SOLIDWORKS Design does for the add-in. Click a link to read that section.

- What does the add-in have to do?
- What does SOLIDWORKS Design do?

## What does the add-in have to do?

The add-in DLL must be created as a COM Server and it must:
1. Implement a co-creatable object that supports SwAddin.
2. During installation call:
- Regsvr32.exe for unmanaged C++ and managed C++/CLI add-ins. See How to use the Regsvr32 tool and troubleshoot Regsvr32 error messages for details.

Register the add-in's CLSID in HKEY_LOCAL_MACHINE\SOFTWARE\SOLIDWORKS\AddIns and set the following registry keys:
- Default to 1 or 0, where 1 enables the add-in in the add-in manager so that it loads when the user starts SOLIDWORKS Design.
- Description to a text description of the add-in that is displayed in the add-in manager.
- Title to a text title of the description that is displayed in the add-in manager.

- RegAsm.exe for C# and VB.NET add-ins. See Registering Assemblies with COM for details.

1. Define event handlers as needed.

In its implementation of ISwAddin::ConnectToSW, the add-in can:
1. Call ISldWorks::SetAddinCallbackInfo and pass the instance handle of the add-in and the object that supports the callback methods. SOLIDWORKS Design holds onto this object and makes callbacks.
2. Call ISldWorks::AddMenuItem3 and pass the callback method associated with the menu item.
3. Call ISldWorks::AddToolbar4 and pass the callback method associated with the toolbar button.

## What does SOLIDWORKS Design do?

When the end-user starts SOLIDWORKS Design, SOLIDWORKS Design:
1. Checks the registry for add-ins.
2. Creates an object associated with the CLSID of the add-in.
3. Performs a QueryInterface on the add-in looking for the SwAddin object.
4. Calls ISwAddin::ConnectToSW.

When the user closes SOLIDWORKS Design or disables an add-in in the add-in Manager, SOLIDWORKS Design:
1. Calls ISwAddin::DisconnectFromSW, providing the add-in an opportunity for cleanup.
2. Destroys the object it created with the add-in CLSID.

If the end-user disables an add-in in the add-in manager, SOLIDWORKS Design does not reload it the next time SOLIDWORKS Design starts. If the end-user closes SOLIDWORKS Design with an add-in enabled, SOLIDWORKS Design reloads the add-in the next time it starts.

To learn more about add-ins and their menu items and toolbars:
- Add-in Callbacks
- Add-in Icons
- Add-in Shortcut Menus
- Add-in Toolbars

## See Also

- Add-in Templates and Wizards
- Add-ins: Callbacks
- Add-ins: Icons
- Add-ins: Shortcut Menus
- Add-ins: Toolbars
