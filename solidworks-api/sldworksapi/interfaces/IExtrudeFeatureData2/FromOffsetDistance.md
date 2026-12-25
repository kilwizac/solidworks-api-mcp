---
type: property
interface: IExtrudeFeatureData2
member: FromOffsetDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IExtrudeFeatureData2.FromOffsetDistance

Gets or sets the offset distance if IExtrudeFeatureData2::FromType is swExtrudeFrom_Offset.

## Signature

```csharp
System.Double FromOffsetDistance {get; set;}
```

## Return Value

Offset distance

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.00

## Examples

- [Create Extruded Thin Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extruded_Thin_Feature_Example_VB.htm)

## See Also

- `IExtrudeFeatureData2.FromOffsetReverse`
- `IExtrudeFeatureData2.GetReverseOffset`
- `IExtrudeFeatureData2.SetReverseOffset`
- `IExtrudeFeatureData2.SetTranslateSurface`
- `IExtrudeFeatureData2.GetTranslateSurface`
