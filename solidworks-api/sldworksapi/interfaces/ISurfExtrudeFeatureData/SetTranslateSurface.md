---
type: method
interface: ISurfExtrudeFeatureData
member: SetTranslateSurface
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfExtrudeFeatureData.SetTranslateSurface

Sets the translate surface setting for this extruded surface.

## Signature

```csharp
void SetTranslateSurface(System.Boolean Fwd, System.Boolean Trans)
```

## Parameters

- `Fwd` (System.Boolean): True sets the translate surface setting in the forward direction, false sets it in the reverse direction
- `Trans` (System.Boolean): True enables the translate surface setting, false disables it

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfExtrudeFeatureData.GetTranslateSurface`
