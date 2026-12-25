---
type: method
interface: ISldWorks
member: RemoveItemFromThirdPartyPopupMenu
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, documents, ui]
---

# ISldWorks.RemoveItemFromThirdPartyPopupMenu

Removes a menu item and icon from a third-party pop-up (shortcut) menu.

## Signature

```csharp
System.Boolean RemoveItemFromThirdPartyPopupMenu(System.Int32 RegisterId, System.Int32 DocType, System.String Item, System.Int32 IconIndex)
```

## Parameters

- `RegisterId` (System.Int32): ID of the shortcut menu from ISldWorks::RegisterThirdPartyPopupMenu
- `DocType` (System.Int32): Document type where to display the shortcut menu, as defined in swDocumentTypes_e
- `Item` (System.String): Name of the shortcut menu item
- `IconIndex` (System.Int32): 1-based index of the icon (see Remarks)

## Return Value

True if the shortcut menu item or icon is removed, false if not

## Remarks

To remove:
- a menu item, specify a valid name for Item only. If you specify both Item and IconIndex, only Item is evaluated; IconIndex is ignored.
- a menu bar icon, specify an empty string for Item and pass the 1-based index value of the icon for IconIndex.

Read about Add-in Shortcut Menus.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Add Shortcut Menus to Add-ins (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Shortcut_Menus_to_Add-ins_VBNET.htm)
- [Add Shortcut Menus to Add-ins (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Shortcut_Menus_to_Add-ins_CSharp.htm)

## See Also

- `ISldWorks.AddItemToThirdPartyPopupMenu`
- `ISldWorks.SetThirdPartyPopupMenuState`
- `ISldWorks.ShowThirdPartyPopupMenu`
- `ISldWorks.AddItemToThirdPartyPopupMenu2`
