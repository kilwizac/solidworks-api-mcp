---
type: method
interface: IExtrudeFeatureData2
member: SetTranslateSurface
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IExtrudeFeatureData2.SetTranslateSurface

Sets the translate surface setting for this extrude feature.

## Signature

```csharp
void SetTranslateSurface(System.Boolean Fwd, System.Boolean ValIn)
```

## Parameters

- `Fwd` (System.Boolean): True makes the end of the extrusion a translation of the reference surface in the forward direction, false makes the end of the extrusion a translation of the reference surface in the reverse direction
- `ValIn` (System.Boolean): True to enable the translate surface setting, false to disable it

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IExtrudeFeatureData2.GetTranslateSurface`
- `IExtrudeFeatureData2.GetReverseOffset`
- `IExtrudeFeatureData2.SetReverseOffset`
- `IExtrudeFeatureData2.FromOffsetDistance`
- `IExtrudeFeatureData2.FromOffsetReverse`
