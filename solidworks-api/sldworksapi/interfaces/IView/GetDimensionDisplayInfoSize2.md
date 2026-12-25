---
type: method
interface: IView
member: GetDimensionDisplayInfoSize2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions, drawings, ui]
---

# IView.GetDimensionDisplayInfoSize2

Gets the number of the dimension lines n the current drawing sheet or the current drawing view.

## Signature

```csharp
System.Int32 GetDimensionDisplayInfoSize2()
```

## Return Value

Number of dimension lines

## Remarks

Call this method before calling IView::IGetDimensionDisplayInfo5 to get the size of the array for that method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IView.GetDimensionCount4`
- `IView.GetDimensionDisplayInfo5`
- `IView.GetDimensionDisplayString4`
- `IView.GetDimensionIds4`
- `IView.GetDimensionInfo6`
- `IView.GetDimensionString4`
- `IView.GetFirstDisplayDimension5`
- `IView.IGetDimensionDisplayInfo5`
- `IView.IGetDimensionDisplayString4`
- `IView.IGetDimensionIds4`
- `IView.IGetDimensionInfo6`
- `IView.IGetDimensionString4`
