---
type: method
interface: IFrame
member: GetSubMenus
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [ui]
---

# IFrame.GetSubMenus

Gets the submenus for this frame.

## Signature

```csharp
System.Object GetSubMenus(System.Int32 DocType, System.String FullMenuName)
```

## Parameters

- `DocType` (System.Int32): Type of document as defined by swDocumentTypes_e
- `FullMenuName` (System.String): Full name of menu

## Return Value

Pointer to an array of the names of the submenus

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IFrame.AddMenu`
- `IFrame.AddMenuItem2`
- `IFrame.AddMenuPopupItem`
- `IFrame.GetSubMenuCount`
- `IFrame.RemoveMenu`
- `IFrame.RenameMenu`
