---
type: method
interface: ISldWorks
member: RemoveFromMenu
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP2
categories: [core, documents, ui]
---

# ISldWorks.RemoveFromMenu

Removes:
- the specified command from all main frame menus or a toolbar or both
- the specified command's parent menus

## Signature

```csharp
System.Boolean RemoveFromMenu(System.Int32 CommandID, System.Int32 DocumentType, System.Int32 Option, System.Boolean RemoveParentMenu)
```

## Parameters

- `CommandID` (System.Int32): Command ID of the command to remove as defined by swCommands_e
- `DocumentType` (System.Int32): Document types in which to remove the command as defined in swDocumentTypes_e
- `Option` (System.Int32):

  - 1 = Menu
  - 2 = Toolbar
  - 3 = Both menu and toolbar
- `RemoveParentMenu` (System.Boolean):

  True to remove the specified command's parent menu, false to not

  NOTE: This parameter is specific to menus only; it does not affect toolbars.

## Return Value

True if the specified items are removed, false if not

## Remarks

This method does not affect context-sensitive menus (also called shortcut menus and pop-up menus); this command only affects main frame menus and toolbars. To remove commands and parent menus from context-sensitive menus, use ISldWorks::RemoveFromPopupMenu.

The specified items are removed after this method executes, and their removal can be seen immediately.

This method is not persistent across SOLIDWORKS Design sessions.

## Availability

SOLIDWORKS 2007 SP2, Revision Number 15.2

## Examples

- [Remove Menu Commands, Menus, and Toolbar Buttons (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Remove_Menu_Commands_Menus_and_Toolbar_Buttons_Example_VB.htm)

## See Also

- `ISldWorks.AddMenu`
- `ISldWorks.AddMenuItem3`
- `ISldWorks.AddMenuPopupItem2`
- `ISldWorks.AddToolbar4`
- `ISldWorks.AddToolbarCommand2`
- `ISldWorks.DragToolbarButton`
- `ISldWorks.HideToolbar2`
- `ISldWorks.RemoveMenu`
- `ISldWorks.RemoveMenuPopupItem2`
- `ISldWorks.RemoveToolbar2`
