---
type: method
interface: IView
member: GetDetailCircleCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, ui]
---

# IView.GetDetailCircleCount2

Gets the number of detail circles in the drawing view.

## Signature

```csharp
System.Int32 GetDetailCircleCount2(out System.Int32 Size)
```

## Parameters

- `Size` (System.Int32): Size, which includes a double for each detail circle; this new double contains the layer ID for the detail circle

## Return Value

Number of detail circles in the drawing view

## Remarks

Call this method before calling IView::GetDetailCircles to get the size of the array for that method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Detail Circle Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Detail_Circle_Information_Example_VB.htm)

## See Also

- `IView.IGetDetail`
- `IView.IGetDetailCircleInfo2`
- `IView.IGetDetailCircleStrings`
- `IView.GetDetail`
- `IView.GetDetailCircleInfo2`
- `IView.GetDetailCircleStrings`
- `IView.GetDetailCircles`
