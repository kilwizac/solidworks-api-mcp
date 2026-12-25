---
type: property
interface: IHoleTable
member: CombineTags
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings]
readonly: false
---

# IHoleTable.CombineTags

Gets or sets whether to combine tags for same-size holes.

## Signature

```csharp
System.Boolean CombineTags {get; set;}
```

## Return Value

True to combine tags for same-size holes, false to not

## Remarks

This property appears in the Scheme section of the Hole Table PropertyManager page in SOLIDWORKS.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IHoleTable.HoleTag`
- `IHoleTable.HoleTagsVisible`
- `IHoleTable.TagStyle`
- `IHoleTable.CombineSameSize`
- `IHoleTable.ShowANSIInchLetterNumberDrillSizes`
