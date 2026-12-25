---
type: method
interface: IView
member: GetTemporaryAxesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [drawings, ui]
---

# IView.GetTemporaryAxesCount

Gets the number of temporary axes in this view.

## Signature

```csharp
System.Int32 GetTemporaryAxesCount()
```

## Return Value

Number of temporary axes in this view

## Remarks

Call this method before calling IView::IGetTemporaryAxes to get the size of the array for that method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get Temporary Axes in Each Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Temporary_Axes_in_Each_Drawing_View_Example_VB.htm)
