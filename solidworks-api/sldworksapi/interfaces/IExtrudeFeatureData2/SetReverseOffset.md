---
type: method
interface: IExtrudeFeatureData2
member: SetReverseOffset
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IExtrudeFeatureData2.SetReverseOffset

Sets the offset direction for this extrude feature.

## Signature

```csharp
void SetReverseOffset(System.Boolean Fwd, System.Boolean ValIn)
```

## Parameters

- `Fwd` (System.Boolean): True sets the reverse offset setting in the forward direction, false sets it in the reverse direction
- `ValIn` (System.Boolean): True enables the reverse offset setting, false disables it

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IExtrudeFeatureData2.GetReverseOffset`
- `IExtrudeFeatureData2.GetTranslateSurface`
- `IExtrudeFeatureData2.SetTranslateSurface`
- `IExtrudeFeatureData2.FromOffsetDistance`
- `IExtrudeFeatureData2.FromOffsetReverse`
