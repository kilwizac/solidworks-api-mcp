---
type: property
interface: IAngleMateFeatureData
member: MateAlignment
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies, features]
readonly: false
---

# IAngleMateFeatureData.MateAlignment

Gets or sets the alignment of this angle mate.

## Signature

```csharp
System.Int32 MateAlignment {get; set;}
```

## Return Value

Mate alignment as defined in swMateAlign_e

## Remarks

If this property is set to swMateAlign_e:
- swMateAlignALIGNED, then vectors normal to the selected entities point in the same direction.
- swMateAlignANTI_ALIGNED, then vectors normal to the selected entities point in opposite directions.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IAngleMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAngleMateFeatureData.html)
