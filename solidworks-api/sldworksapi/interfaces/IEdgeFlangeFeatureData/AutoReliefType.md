---
type: property
interface: IEdgeFlangeFeatureData
member: AutoReliefType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.AutoReliefType

Gets or sets the auto-relief type for this edge flange.

## Signature

```csharp
System.Int32 AutoReliefType {get; set;}
```

## Return Value

Auto-relief type as defined in swSheetMetalReliefTypes_e

## Remarks

This property supports swSheetMetalReliefTypes_e.:
- swSheetMetalReliefRectangular (default)
- swSheetMetalReliefObround
- swSheetMetalReliefTear

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)

## See Also

- `IEdgeFlangeFeatureData.UseReliefRatio`
- `IEdgeFlangeFeatureData.ReliefDepth`
- `IEdgeFlangeFeatureData.ReliefRatio`
- `IEdgeFlangeFeatureData.ReliefTearType`
- `IEdgeFlangeFeatureData.ReliefWidth`
