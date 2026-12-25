---
type: property
interface: IHingeMateFeatureData
member: AngleSelection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features, selections]
readonly: false
---

# IHingeMateFeatureData.AngleSelection

Gets or sets whether to specify angle limits.

## Signature

```csharp
System.Boolean AngleSelection {get; set;}
```

## Return Value

True to specify angle limits, false to not

## Remarks

After setting this property to true, also set:
- IHingeMateFeatureData::Angle
- IHingeMateFeatureData::MaxVal
- IHingeMateFeatureData::MinVal

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IHingeMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IHingeMateFeatureData.html)
