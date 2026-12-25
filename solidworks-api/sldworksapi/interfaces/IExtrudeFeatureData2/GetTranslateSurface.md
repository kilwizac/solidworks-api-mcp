---
type: method
interface: IExtrudeFeatureData2
member: GetTranslateSurface
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IExtrudeFeatureData2.GetTranslateSurface

Gets the translate surface setting for this extrude feature.

## Signature

```csharp
System.Boolean GetTranslateSurface(System.Boolean Fwd)
```

## Parameters

- `Fwd` (System.Boolean): True makes the end of the extrusion a translation of the reference surface in the forward direction, false makes the end of the extrusion a translation of the reference surface in the reverse direction

## Return Value

True if the translate surface setting is enabled, false if it is disabled

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IExtrudeFeatureData2.SetTranslateSurface`
- `IExtrudeFeatureData2.FromOffsetDistance`
- `IExtrudeFeatureData2.GetReverseOffset`
- `IExtrudeFeatureData2.SetReverseOffset`
- `IExtrudeFeatureData2.FromOffsetReverse`
