---
type: property
interface: IDisplayDimension
member: DisplayAsLinear
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
readonly: false
---

# IDisplayDimension.DisplayAsLinear

Gets or sets whether this diameter dimension is displayed as a linear dimension.

## Signature

```csharp
System.Boolean DisplayAsLinear {get; set;}
```

## Return Value

True displays a linear dimension, false displays a diameter dimension

## Remarks

This property applies only to diameter dimensions. It does not affect other types of dimensions.

After using this property, use IModelDoc2::GraphicsRedraw2 to redraw the graphics window to see your changes.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IDisplayDimension.Type2`
- `IDisplayDimension.Foreshortened`
