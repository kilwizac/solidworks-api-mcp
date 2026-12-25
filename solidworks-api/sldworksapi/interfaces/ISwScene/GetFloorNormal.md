---
type: method
interface: ISwScene
member: GetFloorNormal
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISwScene.GetFloorNormal

Gets the normal to the floor of this scene.

## Signature

```csharp
void GetFloorNormal(ref MathPoint Point, ref MathVector Normal)
```

The help page gives `Normal` and `Point` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Point` (MathPoint): IMathPoint
- `Normal` (MathVector): IMathVector

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

See the ISwScene examples.
