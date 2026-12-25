---
type: property
interface: IDisplayDimension
member: SolidLeader
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
readonly: false
---

# IDisplayDimension.SolidLeader

Gets or sets whether this display dimension is displayed with a solid leader for arc and radial dimensions.

## Signature

```csharp
System.Boolean SolidLeader {get; set;}
```

## Return Value

True displays a solid leader, false does not

## Remarks

After using this property, use IModelDoc2::GraphicsRedraw2 to redraw the graphics window to see your changes.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IDisplayDimension.SetBrokenLeader2`
- `IDisplayDimension.GetUseDocBrokenLeader`
- `IDisplayDimension.GetBrokenLeader2`
