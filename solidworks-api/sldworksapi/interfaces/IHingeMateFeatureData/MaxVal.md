---
type: property
interface: IHingeMateFeatureData
member: MaxVal
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# IHingeMateFeatureData.MaxVal

Gets or sets the maximum angular rotation between the two components.

## Signature

```csharp
System.Double MaxVal {get; set;}
```

## Return Value

Maximum angular rotation in radians

## Remarks

This property is valid only if IHingeMateFeatureData::AngleSelection is set to true.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IHingeMateFeatureData example.

## See Also

- `IHingeMateFeatureData.MinVal`
- `IHingeMateFeatureData.Angle`
