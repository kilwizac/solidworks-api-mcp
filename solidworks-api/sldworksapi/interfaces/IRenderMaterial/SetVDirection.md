---
type: method
interface: IRenderMaterial
member: SetVDirection
returns: void
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [ui]
---

# IRenderMaterial.SetVDirection

Obsolete. Superseded by IRenderMaterial::SetVDirection2.

## Signature

```csharp
void SetVDirection(ref System.Double VDir)
```

## Parameters

- `VDir` (System.Double): Array of doubles representing the V direction of the texture-based appearance (see Remarks)

## Remarks

To specify the V direction in the Y direction, set VDir to {0,1,0}.

The mapping type (surface, projection, automatic, etc.) indirectly determines the V direction. This vector is perpendicular to the U direction.

Call IRenderMaterial::SetUDirection to set the U direction.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IRenderMaterial.GetUDirection`
- `IRenderMaterial.GetVDirection`
