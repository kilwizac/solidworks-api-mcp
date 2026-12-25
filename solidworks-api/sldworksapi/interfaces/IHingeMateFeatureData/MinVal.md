---
type: property
interface: IHingeMateFeatureData
member: MinVal
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# IHingeMateFeatureData.MinVal

Gets or sets the minimum angular rotation between the two components.

## Signature

```csharp
System.Double MinVal {get; set;}
```

## Return Value

Minimum angular rotation in radians

## Remarks

This property is valid only if IHingeMateFeatureData::AngleSelection is set to true.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IHingeMateFeatureData example.

## See Also

- `IHingeMateFeatureData.MaxVal`
- `IHingeMateFeatureData.Angle`
