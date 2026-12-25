---
type: method
interface: IView
member: GetTemporaryAxes
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [drawings, ui]
---

# IView.GetTemporaryAxes

Gets the information of the temporary axes displayed in this view.

## Signature

```csharp
System.Object GetTemporaryAxes()
```

## Return Value

Array of double of the information about the temporary axes in this view (see Remarks)

## Remarks

This array contains the start and end points, in that order, of temporary axes.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get Temporary Axes in Each Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Temporary_Axes_in_Each_Drawing_View_Example_VB.htm)

## See Also

- `IView.GetTemporaryAxesCount`
- `IView.IGetTemporaryAxes`
