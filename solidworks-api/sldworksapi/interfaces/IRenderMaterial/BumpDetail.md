---
type: property
interface: IRenderMaterial
member: BumpDetail
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
readonly: false
---

# IRenderMaterial.BumpDetail

Gets or sets the level of granularity for any surface finish for this appearance.

## Signature

```csharp
System.Int32 BumpDetail {get; set;}
```

## Return Value

Level of granularity

## Remarks

This property is only available when Casting, Rough, Chips, Circular or Rough/Smooth is selected for the surface finish.

When set to high detail, individual surface elements appear in sharp focus; when set to low detail, surface elements appear in soft focus.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
