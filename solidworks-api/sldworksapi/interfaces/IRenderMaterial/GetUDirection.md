---
type: method
interface: IRenderMaterial
member: GetUDirection
returns: void
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [ui]
---

# IRenderMaterial.GetUDirection

Obsolete. Superseded by IRenderMaterial::GetUDirection2.

## Signature

```csharp
void GetUDirection(out System.Double UDir)
```

## Parameters

- `UDir` (System.Double): Array of doubles representing the U direction for the texture-based appearance (see Remarks)

## Remarks

Call IRenderMaterial::GetVDirection to get the V direction of the appearance.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IRenderMaterial.SetUDirection`
- `IRenderMaterial.SetVDirection`
