---
type: property
interface: IDecal
member: DecalID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: true
---

# IDecal.DecalID

Gets the SOLIDWORKS decal ID.

## Signature

```csharp
System.Int32 DecalID {get;}
```

## Return Value

SOLIDWORKS decal ID (index number)

## Remarks

By default, decal IDs are persistent, which means if three decals (IDs 1, 2, and 3) were applied to the model, and you removed decal ID 2, then the remaining decal IDs are 1 and 3.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
