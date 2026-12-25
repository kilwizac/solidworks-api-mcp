---
type: property
interface: ISweptFlangeFeatureData
member: Path
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.Path

Gets or sets the sweep path of this swept flange feature.

## Signature

```csharp
System.Object Path {get; set;}
```

## Return Value

Array of edges or a sketch of lines and arcs

## Remarks

If the sweep path is a closed loop, then ISweptFlangeFeatureData::StartOffset and ISweptFlangeFeatureData::EndOffset are not valid.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29

## Examples

See the ISweptFlangeFeatureData and ISheetMetalGaugeTableParameters examples.

## See Also

- `ISweptFlangeFeatureData.GetPathType`
- `ISweptFlangeFeatureData.CylindricalOrConicalEdge`
- `ISweptFlangeFeatureData.FlattenAlongPath`
