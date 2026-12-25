---
type: method
interface: IRenderMaterial
member: SetUDirection
returns: void
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [ui]
---

# IRenderMaterial.SetUDirection

Obsolete. Superseded by IRenderMaterial::SetUDirection2.

## Signature

```csharp
void SetUDirection(ref System.Double UDir)
```

## Parameters

- `UDir` (System.Double): Array of doubles representing the U direction for the texture-based appearance (see Remarks)

## Remarks

To specify the U direction in the X direction, set UDir to {1, 0, 0}.

Call IRenderMaterial::SetVDirection to set the V direction of the appearance.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IRenderMaterial.GetUDirection`
- `IRenderMaterial.GetVDirection`
