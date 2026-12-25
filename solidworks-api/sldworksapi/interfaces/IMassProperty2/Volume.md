---
type: property
interface: IMassProperty2
member: Volume
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
readonly: true
---

# IMassProperty2.Volume

Gets the volume of selected components/bodies.

## Signature

```csharp
System.Double Volume {get;}
```

## Return Value

Volume

## Remarks

If IMassProperty2::IncludeHiddenBodiesOrComponents is reset, then call IMassProperty2::Recalculate before using this property.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMassProperty2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMassProperty2.html)
