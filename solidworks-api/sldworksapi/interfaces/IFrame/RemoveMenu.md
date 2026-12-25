---
type: method
interface: IFrame
member: RemoveMenu
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IFrame.RemoveMenu

Removes a menu item.

## Signature

```csharp
void RemoveMenu(System.String MenuItemString)
```

## Parameters

- `MenuItemString` (System.String): Name of menu item (see Remarks)

## Remarks

Use ISldWorks::GetMenuStrings to get MenuItemString.

## See Also

- `IFrame.AddMenu`
- `IFrame.AddMenuItem2`
- `IFrame.AddMenuPopupItem`
- `IFrame.GetSubMenuCount`
- `IFrame.GetSubMenus`
- `IFrame.IGetSubMenus`
- `IFrame.RenameMenu`
- `ISldWorks.GetMenuStrings`
