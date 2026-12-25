---
type: property
interface: IThreadFeatureData
member: Diameter
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.Diameter

Gets or sets the diameter of the cylindrical face or helix of this thread feature.

## Signature

```csharp
System.Double Diameter {get; set;}
```

## Return Value

0.0 < Diameter of the helix; default is the diameter of the circular edge specified by IThreadFeatureData::Edge

## Remarks

Specify either a value or an equation that starts with an equal sign (=).

This property is valid only if IThreadFeatureData::DiameterOverride is set to true.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)
