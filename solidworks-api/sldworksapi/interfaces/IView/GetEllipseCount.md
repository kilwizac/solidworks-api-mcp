---
type: method
interface: IView
member: GetEllipseCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings, ui]
---

# IView.GetEllipseCount

Gets the number of ellipses in the view.

## Signature

```csharp
System.Int32 GetEllipseCount()
```

## Return Value

Number of ellipses in the view

## Remarks

Call this method before calling IView::IGetEllipses5 to get the size of the array for that method.

## Examples

- [Get Polylines Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Polylines_Information_Example_VB.htm)
