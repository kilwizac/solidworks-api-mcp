---
type: method
interface: IRenderMaterial
member: GetVDirection
returns: void
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [ui]
---

# IRenderMaterial.GetVDirection

Obsolete. Superseded by IRenderMaterial::GetVDirection2.

## Signature

```csharp
void GetVDirection(out System.Double VDir)
```

## Parameters

- `VDir` (System.Double): Array of doubles representing the V direction of the texture-based appearance (see Remarks)

## Availability

SOLIDWORKS 2008 SP0 and later

## Examples

The (surface, projection, automatic, etc.) indirectly determines the V direction. This vector is perpendicular to the U direction.

Call to get the U direction of the appearance.

## See Also

- `IRenderMaterial.SetUDirection`
- `IRenderMaterial.SetVDirection`
