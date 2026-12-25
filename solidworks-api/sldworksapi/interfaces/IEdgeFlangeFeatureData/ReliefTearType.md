---
type: property
interface: IEdgeFlangeFeatureData
member: ReliefTearType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.ReliefTearType

Gets or sets the type of relief tear for this edge flange.

## Signature

```csharp
System.Int32 ReliefTearType {get; set;}
```

## Return Value

Relief tear type as defined in swReliefTearType_e

## Remarks

This property is valid only if:
- IEdgeFlangeFeatureData::UseDefaultBendRelief is set to false,

- and -

- IEdgeFlangeFeatureData::AutoReliefType is set to swSheetMetalReliefTypes_e.swSheetMetalReliefTear.

The default value of this property is swReliefTearType_e.swReliefTearTypeRip.

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)

## See Also

- `IEdgeFlangeFeatureData.ReliefDepth`
- `IEdgeFlangeFeatureData.ReliefRatio`
- `IEdgeFlangeFeatureData.ReliefWidth`
- `IEdgeFlangeFeatureData.UseReliefRatio`
