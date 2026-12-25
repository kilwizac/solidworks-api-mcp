---
type: property
interface: ISweptFlangeFeatureData
member: Profile
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.Profile

Gets or sets the sweep profile of this swept flange feature.

## Signature

```csharp
System.Object Profile {get; set;}
```

## Return Value

Sketch consisting of lines and arcs (see Remarks)

## Remarks

Splines are not supported in sweep profile sketches.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29

## Examples

See the ISweptFlangeFeatureData and ISheetMetalGaugeTableParameters examples.

## See Also

- `ISweptFlangeFeatureData.FlattenAlongPath`
- `ISweptFlangeFeatureData.MaterialInside`
