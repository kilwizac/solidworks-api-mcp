---
type: property
interface: IBeltChainFeatureData
member: BeltThickness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: false
---

# IBeltChainFeatureData.BeltThickness

Gets and sets the belt thickness.

## Signature

```csharp
System.Double BeltThickness {get; set;}
```

## Return Value

Belt thickness

## Remarks

This property is valid only if IBeltChainFeatureData::UseBeltThickness is true. The belt curve is offset from the cylindrical faces of the pulleys by one half the specified belt thickness.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IBeltChainFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBeltChainFeatureData.html)
