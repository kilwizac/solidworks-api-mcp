---
type: method
interface: IView
member: IGetTemporaryAxes
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [drawings, ui]
---

# IView.IGetTemporaryAxes

Gets the information of the temporary axes displayed in this view.

## Signature

```csharp
System.Double IGetTemporaryAxes(System.Int32 TempAxesCount)
```

## Parameters

- `TempAxesCount` (System.Int32):

  Number of temporary axes

  \

## Remarks

Call IView::GetTemporaryAxesCount before calling this method to get the value for TempAxesCount.

This array contains the start and end points, in that order, of temporary axes.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IView.GetTemporaryAxes`
