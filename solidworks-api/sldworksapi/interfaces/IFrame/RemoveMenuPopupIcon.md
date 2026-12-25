---
type: method
interface: IFrame
member: RemoveMenuPopupIcon
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [ui]
---

# IFrame.RemoveMenuPopupIcon

Removes an icon from a context-sensitive shortcut (popup) menu.

## Signature

```csharp
System.Boolean RemoveMenuPopupIcon(System.Int32 Index, System.Int32 DocType, System.Int32 SelectType)
```

## Parameters

- `Index` (System.Int32): Index value of the context-sensitive menu icon; index is 1-based
- `DocType` (System.Int32): Document type as defined in swDocumentTypes_e
- `SelectType` (System.Int32): Selection type from which to remove the context-sensitive menu icon

## Return Value

True if the icon is removed from the context-sensitive menu, false if not

## Remarks

This method is supported in C++ applications only.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IFrame.AddMenuPopupIcon`
- `IFrame.AddMenuPopupItem2`
- `IFrame.AddMenu`
- `IFrame.GetMenu`
- `IFrame.GetSubMenuCount`
- `IFrame.GetSubMenus`
- `IFrame.IGetSubMenus`
- `IFrame.RemoveMenu`
