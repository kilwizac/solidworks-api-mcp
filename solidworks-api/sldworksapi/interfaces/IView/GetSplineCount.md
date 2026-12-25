---
type: method
interface: IView
member: GetSplineCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings, ui]
---

# IView.GetSplineCount

Gets the number of splines in the view.

## Signature

```csharp
System.Int32 GetSplineCount(out System.Int32 PointCount)
```

## Parameters

- `PointCount` (System.Int32): Number of doubles (see IView::GetSplines3 or IView::IGetSplines3 Remarks)

## Return Value

Number of splines in the view
