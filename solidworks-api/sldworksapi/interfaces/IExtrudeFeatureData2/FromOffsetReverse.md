---
type: property
interface: IExtrudeFeatureData2
member: FromOffsetReverse
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IExtrudeFeatureData2.FromOffsetReverse

Gets or sets whether the offset is reverse for this extrusion if IExtrudeFeatureData2::FromType
is swExtrudeFrom_Offset.

## Signature

```csharp
System.Boolean FromOffsetReverse {get; set;}
```

## Return Value

True if offset reverse, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Create Extruded Thin Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extruded_Thin_Feature_Example_VB.htm)

## See Also

- `IExtrudeFeatureData2.FromOffsetDistance`
- `IExtrudeFeatureData2.SetTranslateSurface`
- `IExtrudeFeatureData2.SetReverseOffset`
- `IExtrudeFeatureData2.GetTranslateSurface`
- `IExtrudeFeatureData2.GetReverseOffset`
