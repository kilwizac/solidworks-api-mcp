---
type: property
interface: ILinearPatternFeatureData
member: D2EndReference
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ILinearPatternFeatureData.D2EndReference

Gets or sets the up-to reference geometry in Direction 2 for this bidirectional linear pattern feature.

## Signature

```csharp
System.Object D2EndReference {get; set;}
```

## Return Value

Pattern's up-to reference (vertex, edge, face, or plane) in Direction 2

## Remarks

This property is valid only if ILinearPatternFeatureData::D2EndCondition is set to swPatternEndCondition_e.swPatternEndCondition_UpToReference.

For more information, see the Linear Patterns and the Linear Pattern PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
