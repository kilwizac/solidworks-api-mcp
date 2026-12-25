---
type: property
interface: IThreadFeatureData
member: DiameterOverride
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IThreadFeatureData.DiameterOverride

Gets or sets whether to override the diameter of the cylindrical face or helix of this thread feature.

## Signature

```csharp
System.Boolean DiameterOverride {get; set;}
```

## Return Value

True to override the diameter, false to not (default)

## Remarks

If this property is set to true, use IThreadFeatureData::Diameter to specify the override diameter.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IThreadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IThreadFeatureData.html)
