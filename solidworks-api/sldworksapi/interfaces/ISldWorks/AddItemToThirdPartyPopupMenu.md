---
type: method
interface: ISldWorks
member: AddItemToThirdPartyPopupMenu
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, documents, ui]
---

# ISldWorks.AddItemToThirdPartyPopupMenu

Adds menu items to a pop-up (shortcut) menu in a C++ SOLIDWORKS add-in.

## Signature

```csharp
System.Boolean AddItemToThirdPartyPopupMenu(System.Int32 RegisterId, System.Int32 DocType, System.String Item, System.String CallbackFcnAndModule, System.String CustomName, System.String HintString, System.String BitmapFileName, System.Int32 MenuItemTypeOption)
```

## Parameters

- `RegisterId` (System.Int32): ID of shortcut menu from ISldWorks::RegisterThirdPartyPopupMenu
- `DocType` (System.Int32): Document type where to display shortcut menu, as defined in swDocumentTypes_e
- `Item` (System.String): Name of shortcut menu item (see Remarks)
- `CallbackFcnAndModule` (System.String): Function called when user clicks the shortcut menu item (see Remarks)
- `CustomName` (System.String): Empty string
- `HintString` (System.String): Text to display in the SOLIDWORKS status bar when users move the mouse over this shortcut menu item
- `BitmapFileName` (System.String): Path and filename of the bitmap
- `MenuItemTypeOption` (System.Int32): Menu item as defined in swMenuItemType_e

## Return Value

True if the shortcut menu item is added, false if not

## Remarks

This method is supported in C++ applications only, and it only works in C++ applications implemented as DLLs, not as EXEs.

Read about Add-in Shortcut Menus.

The CallbackFcnAndModule argument specifies which function to call when this shortcut menu item is selected by the user. The syntax is as follows:

```
"dllname@function@updatefunction"
```

where:

| dllname | Name of your library as specified in the project .def file. The actual DLL filename and the definition in the .def file must be the same. |
|---|---|
| function | Name of the function that gets called when the user clicks the shortcut menu item. This function must also be declared as an EXPORT in your .def file. See Add-in Callback and Enable Methods to learn how to implement your function. |
| updatefunction | Optional argument that controls the state of the shortcut menu item. If specified, then SOLIDWORKS calls this function before the shortcut menu item is displayed. Define your updatefunction to return an integer and declare it as an EXPORT or included in your .def file. The display of the third-party shortcut menu item is controlled by the return value of the function as follows: return 0 - Unchecked and disabled. return 1 - Unchecked and enabled. This is the default menu state if no updatefunction is specified. return 2 - Checked and disabled. return 3 - Checked and enabled. See Add-in Callback and Enable Methods to learn how to implement your updatefunction. |

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Example on the help page of ISldWorks.AddItemToThirdPartyPopupMenu](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~AddItemToThirdPartyPopupMenu.html)

## See Also

- `ISldWorks.AddItemToThirdPartyPopupMenu2`
