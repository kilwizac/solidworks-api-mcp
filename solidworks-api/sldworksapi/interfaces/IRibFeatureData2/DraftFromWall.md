---
type: property
interface: IRibFeatureData2
member: DraftFromWall
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
readonly: false
---

# IRibFeatureData2.DraftFromWall

Gets or sets whether to draft the rib from the wall interface or the sketch plane.

## Signature

```csharp
System.Boolean DraftFromWall {get; set;}
```

## Return Value

True to draft from the sketch plane, false to draft from the wall interface

## Remarks

This property is valid only when IRibFeatureData2::EnableDraft is set to true.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
