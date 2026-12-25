---
type: method
interface: IExtrudeFeatureData2
member: GetReverseOffset
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IExtrudeFeatureData2.GetReverseOffset

Gets the offset direction for this extrude feature.

## Signature

```csharp
System.Boolean GetReverseOffset(System.Boolean Fwd)
```

## Parameters

- `Fwd` (System.Boolean): True gets the reverse offset setting in the forward direction, false gets it in the reverse direction

## Return Value

True if the reverse offset setting is enabled, false if it is disabled

## Availability

SOLIDWORKS 2003 FCS, Revisioin Number 11.0

## See Also

- `IExtrudeFeatureData2.SetReverseOffset`
- `IExtrudeFeatureData2.FromOffsetReverse`
- `IExtrudeFeatureData2.FromOffsetDistance`
- `IExtrudeFeatureData2.GetTranslateSurface`
- `IExtrudeFeatureData2.SetTranslateSurface`
