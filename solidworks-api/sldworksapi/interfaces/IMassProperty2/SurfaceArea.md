---
type: property
interface: IMassProperty2
member: SurfaceArea
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
readonly: true
---

# IMassProperty2.SurfaceArea

Gets the surface area of selected components/bodies.

## Signature

```csharp
System.Double SurfaceArea {get;}
```

## Return Value

Surface area

## Remarks

If IMassProperty2::IncludeHiddenBodiesOrComponents is reset, then call IMassProperty2::Recalculate before using this property.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMassProperty2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMassProperty2.html)
