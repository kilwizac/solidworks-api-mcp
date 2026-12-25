---
type: method
interface: IFrame
member: GetSubMenuCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [ui]
---

# IFrame.GetSubMenuCount

Gets the number of submenus for this frame.

## Signature

```csharp
System.Int32 GetSubMenuCount(System.Int32 DocType, System.String FullMenuName)
```

## Parameters

- `DocType` (System.Int32): Type of document as defined by swDocumentTypes_e
- `FullMenuName` (System.String): Full name of the menu

## Return Value

Number of submenus

## Remarks

Call this method before calling IFrame::IGetSubMenus to get the size of the array.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IFrame.GetSubMenus`
- `IFrame.RemoveMenu`
- `IFrame.RenameMenu`
- `IFrame.AddMenu`
- `IFrame.AddMenuItem2`
- `IFrame.AddMenuPopupItem`
