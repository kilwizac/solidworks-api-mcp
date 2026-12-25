---
type: property
interface: IFlatPatternFeatureData
member: SimplifyBends
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IFlatPatternFeatureData.SimplifyBends

Gets or sets whether to simplify bends in this Flat-Pattern feature.

## Signature

```csharp
System.Boolean SimplifyBends {get; set;}
```

## Return Value

True to simplify edges to lines, false to leave edges complex

## Remarks

This property corresponds to the Simplify bends check box on the Parameters group box on the Flat Pattern PropertyManager, which is displayed when you edit the definition of a flat-pattern feature with complex bends in SOLIDWORKS.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
