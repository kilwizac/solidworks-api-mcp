---
type: method
interface: ISldWorks
member: ShowThirdPartyPopupMenu
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, documents, ui]
---

# ISldWorks.ShowThirdPartyPopupMenu

Sets where to show a third-party pop-up (shortcut) menu.

## Signature

```csharp
System.Boolean ShowThirdPartyPopupMenu(System.Int32 RegisterId, System.Int32 Posx, System.Int32 Posy)
```

## Parameters

- `RegisterId` (System.Int32): ID of shortcut menu from ISldWorks::RegisterThirdPartyPopupMenu
- `Posx` (System.Int32): x coordinate for shortcut menu
- `Posy` (System.Int32): y coordinate for shortcut menu

## Return Value

True to show shortcut menu, false to not

## Remarks

Read about Add-in Shortcut Menus.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Add Shortcut Menus to Add-ins (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Shortcut_Menus_to_Add-ins_VBNET.htm)
- [Add Shortcut Menus to Add-ins (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Shortcut_Menus_to_Add-ins_CSharp.htm)
