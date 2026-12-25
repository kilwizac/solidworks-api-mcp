---
type: method
interface: IView
member: IGetDimensionString4
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions, drawings, ui]
---

# IView.IGetDimensionString4

Gets the strings containing the text associated with each dimension in the current drawing sheet or the current drawing view.

## Signature

```csharp
System.String IGetDimensionString4()
```

## Return Value

Array of strings containing the text associated with each dimension

## Remarks

Use IView::GetDimensionCount4 to determine the number of strings to be returned.

This method does not support hole callouts.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IView.GetDimensionDisplayInfo5`
- `IView.GetDimensionDisplayInfoSize2`
- `IView.GetDimensionDisplayString4`
- `IView.GetDimensionIds4`
- `IView.GetDimensionInfo6`
- `IView.GetDimensionString4`
- `IView.GetFirstDisplayDimension5`
- `IView.IGetDimensionDisplayInfo5`
- `IView.IGetDimensionDisplayString4`
- `IView.IGetDimensionIds4`
- `IView.IGetDimensionInfo6`
- `IView.ProjectedDimensions`
