---
type: property
interface: ICosmosMotionStudyProperties
member: UsePreciseContact
returns: System.Boolean
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# ICosmosMotionStudyProperties.UsePreciseContact

Gets or sets whether to use precise contact.

## Signature

```csharp
System.Boolean UsePreciseContact {get; set;}
```

## Return Value

True to use precise contact, false to not

## Remarks

Select to calculate contact by using the equations that represent the solid bodies, instead of many-sided polygons. This results in analytically correct contact, but takes the longest to calculate.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
