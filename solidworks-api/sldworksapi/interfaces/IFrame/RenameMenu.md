---
type: method
interface: IFrame
member: RenameMenu
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IFrame.RenameMenu

Renames a menu item.

## Signature

```csharp
void RenameMenu(System.String MenuItemString, System.String NewName)
```

## Parameters

- `MenuItemString` (System.String): Name of the menu item
- `NewName` (System.String): New name of this menu item

## Remarks

Use ISldWorks::GetMenuStrings to get MenuItemString.

## See Also

- `IFrame.AddMenu`
- `IFrame.AddMenuItem2`
- `IFrame.GetSubMenuCount`
- `IFrame.GetSubMenus`
- `IFrame.IGetSubMenus`
- `IFrame.RemoveMenu`
- `ISldWorks.GetMenuStrings`
