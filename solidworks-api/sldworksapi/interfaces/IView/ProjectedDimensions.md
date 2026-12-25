---
type: property
interface: IView
member: ProjectedDimensions
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions, drawings, ui]
readonly: false
---

# IView.ProjectedDimensions

Gets or sets whether dimensions in this view are true or projected.

## Signature

```csharp
System.Boolean ProjectedDimensions {get; set;}
```

## Return Value

True if the dimensions in this drawing view are projected measurements, false if the dimensions in this drawing view are true measurements

## Remarks

Existing dimensions in this drawing view are deleted when this property is changed.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IView.GetDimensionCount4`
- `IView.GetDimensionIds4`
- `IView.GetDimensionInfo6`
- `IView.GetDimensionString4`
- `IView.IGetDimensionIds4`
- `IView.IGetDimensionInfo6`
- `IView.IGetDimensionString4`
