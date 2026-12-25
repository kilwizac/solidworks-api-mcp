---
type: method
interface: IFrame
member: IGetSubMenus
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [ui]
---

# IFrame.IGetSubMenus

Gets the submenus for this frame.

## Signature

```csharp
System.String IGetSubMenus(System.Int32 DocType, System.String FullMenuName, System.Int32 NumSubMenus)
```

## Parameters

- `DocType` (System.Int32): Type of document as defined by swDocumentTypes_e
- `FullMenuName` (System.String): Full name of menu
- `NumSubMenus` (System.Int32): Number of submenus

## Return Value

- in-process, unmanaged C++: Pointer to an array of the names of the submenus of size NumSubMenus

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IFrame::GetSubMenuCount before calling this method to get the size of the array.

## Availability

SoldiWorks 2003 FCS, Revision Number 11.0

## See Also

- `IFrame.AddMenu`
- `IFrame.AddMenuItem2`
- `IFrame.AddMenuPopupItem`
- `IFrame.GetSubMenus`
